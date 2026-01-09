# Quick Setup Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Python 3.8+ installed
- ✅ Node.js 16+ and Yarn installed
- ✅ MongoDB running (local or Atlas)
- ✅ OpenAI API key

## Step-by-Step Setup

### 1. Configure Google Gemini API Key

Edit `backend/.env` and add your Google Gemini API key:

```bash
cd /Users/andrew/Dev/SpeechScoring/backend
nano .env  # or use your preferred editor
```

Replace the placeholder with your actual key:
```
GEMINI_API_KEY=YOUR_ACTUAL_GEMINI_API_KEY_HERE
```

**Get your API key from**: https://aistudio.google.com/app/apikey

### 2. Start MongoDB

If using local MongoDB:
```bash
# macOS with Homebrew
brew services start mongodb-community

# Or manually
mongod --config /usr/local/etc/mongod.conf
```

If using MongoDB Atlas, update `MONGODB_URL` in `backend/.env`.

### 3. Run the Application

**Option A: Use the startup script (recommended)**
```bash
cd /Users/andrew/Dev/SpeechScoring
./start.sh
```

**Option B: Manual startup**

Terminal 1 (Backend):
```bash
cd /Users/andrew/Dev/SpeechScoring/backend
source venv/bin/activate
python seed_data.py
uvicorn main:app --reload
```

Terminal 2 (Frontend):
```bash
cd /Users/andrew/Dev/SpeechScoring/frontend
yarn dev
```

### 4. Access the Application

Open your browser to: **http://localhost:5173**

## Testing the Application

### Test 1: Basic Flow
1. Click "Start Recording"
2. Read the displayed sentence clearly
3. Click "Stop Recording"
4. Click "Submit for Evaluation"
5. View your score and error analysis

### Test 2: Test TH Sound Detection
1. Get a sentence with "th" (e.g., "I think this is a great opportunity")
2. Intentionally say "sink" instead of "think"
3. Verify the error is highlighted with explanation

### Test 3: Test Recommendations
1. Make pronunciation errors
2. Check if a recommended sentence appears
3. Click "Practice This Sentence" to try it

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `brew services list`
- Check connection string in `backend/.env`

### Google Gemini API Error
- Verify API key in `backend/.env`
- Get your key from: https://aistudio.google.com/app/apikey
- Ensure the API is enabled in your Google Cloud project

### Microphone Permission
- Browser will ask for microphone permission
- Grant permission to enable recording

### Port Already in Use
- Backend (8000): `lsof -ti:8000 | xargs kill`
- Frontend (5173): `lsof -ti:5173 | xargs kill`

## API Documentation

Once backend is running, visit:
- **Interactive API Docs**: http://localhost:8000/docs
- **Alternative Docs**: http://localhost:8000/redoc

## Next Steps

1. Practice with different sentences
2. Try intentional mispronunciations to test error detection
3. Follow recommendations to improve specific sounds
4. Check the main README.md for architecture details

Enjoy practicing your pronunciation! 🎤
