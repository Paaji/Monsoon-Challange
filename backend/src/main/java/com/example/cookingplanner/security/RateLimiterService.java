package com.example.cookingplanner.security;

import com.example.cookingplanner.exception.RateLimitExceededException;
import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.Refill;
import jakarta.servlet.http.HttpServletRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * IP-based rate limiter using Bucket4j token bucket algorithm.
 * Protects the meal plan endpoint from excessive requests.
 */
@Component
@Slf4j
public class RateLimiterService {

    private final Map<String, Bucket> buckets = new ConcurrentHashMap<>();

    @Value("${rate-limiting.enabled:true}")
    private boolean enabled;

    @Value("${rate-limiting.capacity:20}")
    private int capacity;

    @Value("${rate-limiting.refill-tokens:10}")
    private int refillTokens;

    @Value("${rate-limiting.refill-duration-minutes:1}")
    private int refillDurationMinutes;

    /**
     * Checks if the request is within the rate limit.
     * Throws RateLimitExceededException if the limit is exceeded.
     */
    public void checkLimit(HttpServletRequest request) {
        if (!enabled) {
            return;
        }

        String clientIp = extractClientIp(request);
        Bucket bucket = buckets.computeIfAbsent(clientIp, this::createBucket);

        if (!bucket.tryConsume(1)) {
            log.warn("Rate limit exceeded for IP: [REDACTED]");
            throw new RateLimitExceededException(
                    "Too many requests. Please wait a moment before generating another meal plan.");
        }
    }

    private Bucket createBucket(String ip) {
        Bandwidth limit = Bandwidth.classic(
                capacity,
                Refill.greedy(refillTokens, Duration.ofMinutes(refillDurationMinutes)));
        return Bucket.builder().addLimit(limit).build();
    }

    /**
     * Extracts the real client IP, handling reverse proxy headers.
     */
    private String extractClientIp(HttpServletRequest request) {
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isBlank()) {
            // Take only first IP (the original client)
            return xForwardedFor.split(",")[0].strip();
        }
        String xRealIp = request.getHeader("X-Real-IP");
        if (xRealIp != null && !xRealIp.isBlank()) {
            return xRealIp.strip();
        }
        return request.getRemoteAddr();
    }
}
