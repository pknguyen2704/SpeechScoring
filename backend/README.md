# Backend - Speech Pronunciation Scoring API

FastAPI backend for pronunciation evaluation using Google Gemini API and intelligent error detection.

## Architecture

### Core Components

1. **Routes** (`routes/`)
   - `sentences.py`: Random sentence generation
   - `pronunciation.py`: Audio evaluation endpoint

2. **Services** (`services/`)
   - `whisper_service.py`: Google Gemini API integration for speech-to-text
   - `evaluation_service.py`: Pronunciation comparison and scoring
   - `recommendation_service.py`: Smart sentence recommendations

3. **Models** (`models.py`)
   - Pydantic models for request/response validation
   - Database document schemas

4. **Database** (`database.py`)
   - MongoDB connection management
   - Collection accessors

## Evaluation Algorithm

### Error Detection

The evaluation service uses multiple techniques:

1. **Word Alignment**: Dynamic programming to align expected vs actual words
2. **Levenshtein Distance**: Measure word similarity
3. **Phonetic Matching**: Double Metaphone algorithm for sound-alike detection
4. **Pattern Recognition**: Common pronunciation errors (th→s, r→w, v→w, etc.)

### Scoring

Score calculation (0-100):
- Start with 100 points
- Deduct based on error severity:
  - Missing word: -15 points
  - Extra word: -10 points
  - Phonetic errors (th, r, v sounds): -8 points
  - Phonetic similarity: -5 points
  - Other wrong words: -12 points

### Recommendations

Smart recommendation system:
1. Extract phonetic issues from errors
2. Query database for sentences with matching phonetic tags
3. Prioritize sentences with multiple matching tags
4. Return best match for targeted practice

## API Documentation

When running, visit `http://localhost:8000/docs` for interactive API documentation.

## Environment Variables

- `GEMINI_API_KEY`: Your Google Gemini API key
- `MONGODB_URL`: MongoDB connection string (default: `mongodb://localhost:27017`)
- `DATABASE_NAME`: Database name (default: `speech_scoring`)

## Development

```bash
# Install dependencies
pip install -r requirements.txt

# Run with auto-reload
uvicorn main:app --reload

# Seed database
python seed_data.py
```

## Testing

The service includes a fallback for testing without an API key. For production, ensure you have a valid Google Gemini API key.
