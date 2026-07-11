# MonsoonShield - Monsoon Preparedness & Citizen Assistance

MonsoonShield is a production-quality, generative AI-powered application designed to assist individuals and communities in planning, staying safe, and reporting hazards before, during, and after severe monsoon seasons.

The application leverages **Google Gemini AI** to formulate personalized preparedness plans, routing safety advisories, and emergency safety Q&As in multiple languages. It queries real-time forecast data and meteorological alerts via **WeatherAPI.com**, and displays citizen-reported local incidents (e.g., flooding, roadblocks, power outages) on an interactive **Leaflet Map**.

---

## Technology Stack

### Backend
- **Python 3.12+**
- **FastAPI** (Asynchronous endpoints)
- **SQLite** (Default local storage via SQLAlchemy)
- **HTTPX** (Non-blocking weather client)
- **Google Generative AI SDK** (Gemini text synthesis)
- **Pydantic** (Validation & Schemas)

### Frontend
- **React (Vite + TypeScript)**
- **Tailwind CSS** (Custom theme configuration)
- **Leaflet & React-Leaflet** (Interactive OpenStreetMap tracking)
- **Axios** (API communications)
- **Lucide React** (Vector icons)

---

## Directory Structure

```
.
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   │   ├── ai.py           # Gemini Plan, Travel & Q&A endpoints
│   │   │   ├── checklist.py    # Supplies checklist operations
│   │   │   ├── reports.py      # Hazard reports submission & listings
│   │   │   └── weather.py      # Weather lookup client routes
│   │   ├── services/
│   │   │   ├── gemini_service.py   # Google Gemini prompt engineering
│   │   │   └── weather_service.py  # Asynchronous HTTPX Weather API client
│   │   ├── config.py           # Settings manager via Pydantic
│   │   ├── database.py         # SQLAlchemy Engine & dependency setup
│   │   ├── models.py           # SQLite database models
│   │   ├── schemas.py          # Input/Output validation models
│   │   └── main.py             # App routing, CORS & seeding entrypoint
│   ├── tests/
│   │   └── test_main.py        # Complete Pytest automation test suite
│   ├── .env.example
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.tsx       # Live metrics & weather warnings
│   │   │   ├── PreparednessPlan.tsx# Dynamic AI plan writer & markdown download
│   │   │   ├── Checklist.tsx       # Local supplies checklist tracker
│   │   │   ├── CommunityMap.tsx    # Leaflet incident mapper
│   │   │   ├── TravelAdvisor.tsx   # AI route hazard evaluator
│   │   │   ├── SafetyQA.tsx        # Chatbot for emergency answers
│   │   │   └── Navbar.tsx          # Nav header with mobile support
│   │   ├── services/
│   │   │   └── api.ts              # Axios api setup mapping backend routes
│   │   ├── App.tsx                 # Base tabs manager & routing
│   │   ├── index.css               # Main styling rules with leaflet themes
│   │   ├── main.tsx                # App rendering mount
│   │   └── types.ts                # App data TypeScript definitions
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── index.html
├── .gitignore
└── README.md
```

---

## Installation & Setup

### 1. Prerequisites
- **Python 3.12+**
- **Node.js 18+ & npm**

### 2. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install required packages:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure environment variables. Copy `.env.example` to `.env` and fill in your keys:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and fill in:
   - `GEMINI_API_KEY`: Get a free key from [Google AI Studio](https://aistudio.google.com/).
   - `WEATHER_API_KEY`: Get a free API key from [WeatherAPI.com](https://www.weatherapi.com/).

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```

---

## Running the Application

### 1. Start Backend Server
Ensure you are in the `backend` folder with your virtual environment activated:
```bash
uvicorn app.main:app --reload
```
The FastAPI documentation will be available locally at `http://localhost:8000/docs`.

### 2. Start Frontend Dev Server
Ensure you are in the `frontend` folder:
```bash
npm run dev
```
The React client application will be running locally at `http://localhost:5173`.

---

## Running Verification Tests

To verify all backend routing, DB integrations, and input validations are functioning correctly, run:
```bash
cd backend
pytest -v
```
This triggers the complete test suite written in `backend/tests/test_main.py` using an in-memory SQLite database, leaving your main database clean.
