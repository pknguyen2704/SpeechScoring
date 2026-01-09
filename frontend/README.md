# Frontend - Speech Pronunciation Scoring

React + Vite frontend with Material UI for pronunciation practice.

## Component Structure

### Main Components

1. **App.jsx**
   - Main application container
   - State management for practice flow
   - Navigation between practice and result views

2. **PracticePage.jsx**
   - Displays practice sentence
   - Audio recording interface
   - Text-to-speech functionality
   - Submit button for evaluation

3. **ResultPage.jsx**
   - Score display with progress bar
   - Transcription comparison
   - Error analysis with highlighting
   - Recommendation card

4. **AudioRecorder.jsx**
   - MediaRecorder API integration
   - Recording timer
   - Visual feedback during recording
   - Blob generation for upload

5. **ErrorHighlight.jsx**
   - Word-level error highlighting
   - Interactive tooltips with explanations
   - Color-coded by error type

6. **RecommendationCard.jsx**
   - Displays recommended next sentence
   - Practice button to load recommendation

## Styling

### Theme (`theme.js`)

Custom Material UI theme with:
- Modern color palette (Indigo, Pink accents)
- Inter font family
- Rounded corners and shadows
- Gradient buttons

### Design Principles

- **Clean & Modern**: Gradient backgrounds, smooth transitions
- **Professional**: Consistent spacing, typography hierarchy
- **Interactive**: Hover effects, animations, visual feedback
- **Accessible**: High contrast, clear labels, tooltips

## State Management

Simple useState-based flow:
1. Load random sentence
2. Record audio
3. Submit for evaluation
4. Display results
5. Practice recommendation or new sentence

## API Integration

`services/api.js` provides:
- `getRandomSentence()`: Fetch practice sentence
- `evaluatePronunciation(audioBlob, sentenceId)`: Submit for scoring

Uses Vite proxy to avoid CORS issues in development.

## Development

```bash
# Install dependencies
yarn install

# Start dev server
yarn dev

# Build for production
yarn build
```

## Browser Compatibility

Requires modern browser with:
- MediaRecorder API support
- Web Audio API
- ES6+ JavaScript

Tested on Chrome, Firefox, Safari, Edge.
