package com.example.cookingplanner.ai;

import com.example.cookingplanner.exception.AiServiceException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;
import reactor.core.publisher.Mono;

import java.util.List;

/**
 * Low-level Gemini API client.
 * Responsible only for HTTP communication with the Gemini API.
 * Does NOT contain business logic.
 */
@Component
@Slf4j
public class GeminiClient {

    private final WebClient webClient;
    private final ObjectMapper objectMapper;

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.model}")
    private String model;

    @Value("${gemini.api.max-output-tokens}")
    private int maxOutputTokens;

    @Value("${gemini.api.temperature}")
    private double temperature;

    public GeminiClient(
            @Qualifier("geminiWebClient") WebClient webClient,
            ObjectMapper objectMapper) {
        this.webClient = webClient;
        this.objectMapper = objectMapper;
    }

    /**
     * Sends a prompt to Gemini and returns the raw text response.
     * Requests JSON mime type to encourage structured output.
     *
     * @param prompt the complete prompt to send
     * @return the raw text response from Gemini
     */
    public String generateContent(String prompt) {
        log.info("Sending request to Gemini model: {}", model);

        GeminiRequest request = buildRequest(prompt);
        String endpoint = "/models/" + model + ":generateContent?key=" + apiKey;

        try {
            GeminiResponse response = webClient.post()
                    .uri(endpoint)
                    .bodyValue(request)
                    .retrieve()
                    .onStatus(HttpStatus.TOO_MANY_REQUESTS::equals, clientResponse -> {
                        log.warn("Gemini API rate limit exceeded");
                        return Mono.error(new AiServiceException("AI service rate limit exceeded. Please try again later."));
                    })
                    .onStatus(status -> status.is4xxClientError(), clientResponse ->
                            clientResponse.bodyToMono(String.class).flatMap(body -> {
                                log.error("Gemini 4xx error: {}", body.length() > 200 ? body.substring(0, 200) : body);
                                return Mono.error(new AiServiceException("AI service request error. Please check your inputs."));
                            }))
                    .onStatus(status -> status.is5xxServerError(), clientResponse -> {
                        log.error("Gemini 5xx error received");
                        return Mono.error(new AiServiceException("AI service is temporarily unavailable. Please try again later."));
                    })
                    .bodyToMono(GeminiResponse.class)
                    .block();

            if (response == null) {
                throw new AiServiceException("Received empty response from AI service");
            }

            String text = response.extractText();
            if (text == null || text.isBlank()) {
                log.warn("Gemini returned empty text. Finish reason: {}",
                        response.candidates() != null && !response.candidates().isEmpty()
                                ? response.candidates().getFirst().finishReason()
                                : "unknown");
                throw new AiServiceException("AI service returned an empty response. Please try again.");
            }

            log.info("Gemini response received. Tokens used: {}",
                    response.usageMetadata() != null ? response.usageMetadata().totalTokenCount() : "unknown");

            return text;

        } catch (WebClientResponseException e) {
            log.error("WebClient error calling Gemini: status={}", e.getStatusCode());
            throw new AiServiceException("Failed to communicate with AI service: " + e.getStatusCode());
        } catch (AiServiceException e) {
            throw e;
        } catch (Exception e) {
            log.error("Unexpected error calling Gemini API", e);
            throw new AiServiceException("Unexpected error occurred while generating meal plan.");
        }
    }

    private GeminiRequest buildRequest(String prompt) {
        return GeminiRequest.builder()
                .contents(List.of(
                        GeminiRequest.Content.builder()
                                .role("user")
                                .parts(List.of(
                                        GeminiRequest.Part.builder()
                                                .text(prompt)
                                                .build()))
                                .build()))
                .generationConfig(GeminiRequest.GenerationConfig.builder()
                        .temperature(temperature)
                        .maxOutputTokens(maxOutputTokens)
                        .responseMimeType("application/json")
                        .build())
                .safetySettings(buildSafetySettings())
                .build();
    }

    private List<GeminiRequest.SafetySetting> buildSafetySettings() {
        return List.of(
                GeminiRequest.SafetySetting.builder()
                        .category("HARM_CATEGORY_HARASSMENT")
                        .threshold("BLOCK_MEDIUM_AND_ABOVE")
                        .build(),
                GeminiRequest.SafetySetting.builder()
                        .category("HARM_CATEGORY_HATE_SPEECH")
                        .threshold("BLOCK_MEDIUM_AND_ABOVE")
                        .build(),
                GeminiRequest.SafetySetting.builder()
                        .category("HARM_CATEGORY_SEXUALLY_EXPLICIT")
                        .threshold("BLOCK_MEDIUM_AND_ABOVE")
                        .build(),
                GeminiRequest.SafetySetting.builder()
                        .category("HARM_CATEGORY_DANGEROUS_CONTENT")
                        .threshold("BLOCK_MEDIUM_AND_ABOVE")
                        .build()
        );
    }
}
