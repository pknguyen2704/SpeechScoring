# Speech Pronunciation Scoring MVP

A modern web application for practicing and scoring English pronunciation using AI-powered speech recognition and intelligent error detection.

## 🎯 Features

- **Random Sentence Practice**: Get random English sentences to practice pronunciation
- **Audio Recording**: Record your voice directly in the browser
- **AI-Powered Evaluation**: Uses Google Gemini API for accurate speech-to-text conversion
- **Smart Error Detection**: Identifies pronunciation errors including:
  - Wrong words
  - Missing/extra words
  - Phonetic similarities (e.g., "think" → "sink")
- **Interactive Error Highlighting**: Hover over highlighted words for detailed explanations
- **Intelligent Recommendations**: Get suggested sentences based on your pronunciation challenges
- **Modern UI**: Clean, professional interface built with Material UI

## 🛠️ Tech Stack

### Frontend
- React 18 + Vite
- Material UI (MUI)
- Axios for API calls
- MediaRecorder API for audio recording

### Backend
- FastAPI (Python)
- Google Gemini API
- MongoDB
- Phonetic analysis libraries (Metaphone, Levenshtein)

## 📋 Prerequisites

- Node.js 16+ and Yarn
- Python 3.8+
- MongoDB (local or MongoDB Atlas)
- Google Gemini API key

## 🚀 Quick Start

### 1. Clone and Setup

```bash
cd /Users/andrew/Dev/SpeechScoring
```

### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

## 🔧 Configuration Notes

### Google Gemini API Key
The application requires a Google Gemini API key. Add it to `backend/.env`:
```
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

Get your API key from: https://aistudio.google.com/app/apikeys

### MongoDB Configuration
Configure your MongoDB connection in `backend/.env`:
```
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=speech_scoring
```

### 3. Seed Database

```bash
# Make sure MongoDB is running
python seed_data.py
```

### 4. Start Backend

```bash
uvicorn main:app --reload
```

Backend will run on `http://localhost:8000`

### 5. Frontend Setup

Open a new terminal:

```bash
cd frontend

# Dependencies are already installed
# Start development server
yarn dev
```

Frontend will run on `http://localhost:5173`

### 6. Open Application

Visit `http://localhost:5173` in your browser and start practicing!

## 📖 How to Use

1. **Practice**: Read the displayed sentence clearly
2. **Record**: Click "Start Recording" and speak the sentence
3. **Submit**: Click "Stop Recording" then "Submit for Evaluation"
4. **Review**: See your score, errors, and get recommendations
5. **Improve**: Practice recommended sentences targeting your weak areas

## 🏗️ Project Structure

```
SpeechScoring/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── models.py               # Pydantic models
│   ├── database.py             # MongoDB connection
│   ├── seed_data.py            # Database seeding
│   ├── routes/
│   │   ├── sentences.py        # Sentence endpoints
│   │   └── pronunciation.py    # Evaluation endpoints
│   └── services/
│       ├── whisper_service.py  # Google Gemini integration
│       ├── evaluation_service.py   # Pronunciation evaluation
│       └── recommendation_service.py  # Smart recommendations
└── frontend/
    ├── src/
    │   ├── App.jsx             # Main application
    │   ├── theme.js            # Material UI theme
    │   ├── components/
    │   │   ├── PracticePage.jsx
    │   │   ├── ResultPage.jsx
    │   │   ├── AudioRecorder.jsx
    │   │   ├── ErrorHighlight.jsx
    │   │   └── RecommendationCard.jsx
    │   └── services/
    │       └── api.js          # API client
    └── vite.config.js
```

## 🔧 API Endpoints

### GET `/sentence/random`
Get a random practice sentence

**Response:**
```json
{
  "id": "...",
  "text": "I think this is a great opportunity",
  "difficulty": "medium"
}
```

### POST `/pronunciation/evaluate`
Evaluate pronunciation

**Request:**
- `audio`: Audio file (multipart/form-data)
- `sentence_id`: Sentence ID

**Response:**
```json
{
  "score": 82,
  "transcribed_text": "I sink this is a great opportunity",
  "errors": [
    {
      "word": "think",
      "expected": "think",
      "actual": "sink",
      "type": "th_sound",
      "explanation": "Put your tongue between your teeth for the 'th' sound",
      "position": 1
    }
  ],
  "recommend_sentence": {
    "id": "...",
    "text": "Thank you for thinking about this"
  }
}
```

## 🎨 Features Highlights

- **Gradient UI**: Modern gradient backgrounds and smooth animations
- **Real-time Feedback**: Visual recording indicator with timer
- **Text-to-Speech**: Listen to correct pronunciation
- **Responsive Design**: Works on desktop and mobile browsers
- **Error Categorization**: Different colors for different error types
- **Smart Tooltips**: Hover over errors for detailed explanations

## 🔒 Notes

- The app requires microphone permissions
- Audio is processed server-side and not stored
- OpenAI Whisper API requires an active API key with credits
### Fallback Mode
The service includes a fallback for testing without an API key, returning a mock transcription.

## 📝 License

MIT

## 🤝 Contributing

This is an MVP. Feel free to extend with:
- User authentication
- Progress tracking
- More sophisticated ML models
- Additional language support
- Detailed analytics
