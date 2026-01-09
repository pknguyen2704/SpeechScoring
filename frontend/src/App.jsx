import React, { useState, useEffect } from 'react';
import { ThemeProvider, CssBaseline, Box, AppBar, Toolbar, Typography } from '@mui/material';
import { RecordVoiceOver } from '@mui/icons-material';
import theme from './theme';
import PracticePage from './components/PracticePage';
import ResultPage from './components/ResultPage';
import LoadingScreen from './components/LoadingScreen';
import { getRandomSentence, evaluatePronunciation } from './services/api';

function App() {
  const [currentView, setCurrentView] = useState('practice'); // 'practice' or 'result'
  const [sentence, setSentence] = useState(null);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadNewSentence();
  }, []);

  const loadNewSentence = async () => {
    try {
      const data = await getRandomSentence();
      setSentence(data);
      setCurrentView('practice');
      setResult(null);
    } catch (error) {
      console.error('Error loading sentence:', error);
      alert('Failed to load sentence. Please make sure the backend is running.');
    }
  };

  const handleSubmitRecording = async (audioBlob) => {
    if (!sentence) return;

    setIsLoading(true);
    try {
      const evaluationResult = await evaluatePronunciation(audioBlob, sentence.id);
      setResult(evaluationResult);
      setCurrentView('result');
    } catch (error) {
      console.error('Error evaluating pronunciation:', error);
      alert('Failed to evaluate pronunciation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePracticeRecommendation = async () => {
    if (result?.recommend_sentence) {
      setSentence({
        id: result.recommend_sentence.id,
        text: result.recommend_sentence.text,
        difficulty: 'medium',
      });
      setCurrentView('practice');
      setResult(null);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
        {/* Header */}
        <AppBar
          position="static"
          sx={{
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
          }}
        >
          <Toolbar>
            <RecordVoiceOver sx={{ mr: 2, fontSize: 32 }} />
            <Typography variant="h5" component="div" sx={{ fontWeight: 700 }}>
              Speech Pronunciation Scoring
            </Typography>
          </Toolbar>
        </AppBar>

        {/* Main Content */}
        <Box sx={{ pb: 4 }}>
          {isLoading ? (
            <LoadingScreen />
          ) : currentView === 'practice' ? (
            <PracticePage
              sentence={sentence}
              onSubmit={handleSubmitRecording}
              onNewSentence={loadNewSentence}
              isLoading={isLoading}
            />
          ) : (
            <ResultPage
              result={result}
              originalSentence={sentence?.text || ''}
              onNewSentence={loadNewSentence}
              onPracticeRecommendation={handlePracticeRecommendation}
            />
          )}
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
