import React, { useState } from 'react';
import {
    Box,
    Card,
    CardContent,
    Typography,
    Button,
    CircularProgress,
    Container,
    Paper,
} from '@mui/material';
import { VolumeUp, Refresh } from '@mui/icons-material';
import AudioRecorder from './AudioRecorder';

const PracticePage = ({ sentence, onSubmit, onNewSentence, isLoading }) => {
    const [audioBlob, setAudioBlob] = useState(null);
    const [isRecording, setIsRecording] = useState(false);

    const handleRecordingComplete = (blob) => {
        setAudioBlob(blob);
    };

    const handleSubmit = () => {
        if (audioBlob) {
            onSubmit(audioBlob);
            setAudioBlob(null);
        }
    };

    const handleSpeak = () => {
        if ('speechSynthesis' in window && sentence) {
            const utterance = new SpeechSynthesisUtterance(sentence.text);
            utterance.lang = 'en-US';
            utterance.rate = 0.9;
            window.speechSynthesis.speak(utterance);
        }
    };

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
                <Typography
                    variant="h3"
                    gutterBottom
                    sx={{
                        background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontWeight: 800,
                    }}
                >
                    Practice Your Pronunciation
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    Read the sentence below clearly and naturally
                </Typography>
            </Box>

            <Card
                sx={{
                    mb: 3,
                    background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                    border: '2px solid #e2e8f0',
                }}
            >
                <CardContent sx={{ p: 4 }}>
                    {sentence ? (
                        <>
                            <Typography
                                variant="h4"
                                sx={{
                                    textAlign: 'center',
                                    color: '#1e293b',
                                    fontWeight: 600,
                                    lineHeight: 1.6,
                                    mb: 3,
                                }}
                            >
                                "{sentence.text}"
                            </Typography>

                            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
                                <Button
                                    variant="outlined"
                                    startIcon={<VolumeUp />}
                                    onClick={handleSpeak}
                                    sx={{ borderRadius: 2 }}
                                >
                                    Listen
                                </Button>
                                <Button
                                    variant="outlined"
                                    startIcon={<Refresh />}
                                    onClick={onNewSentence}
                                    sx={{ borderRadius: 2 }}
                                >
                                    New Sentence
                                </Button>
                            </Box>
                        </>
                    ) : (
                        <Box sx={{ textAlign: 'center', py: 4 }}>
                            <CircularProgress />
                        </Box>
                    )}
                </CardContent>
            </Card>

            <Paper
                elevation={3}
                sx={{
                    p: 4,
                    borderRadius: 3,
                    background: isRecording
                        ? 'linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)'
                        : 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
                    transition: 'all 0.3s ease-in-out',
                }}
            >
                <AudioRecorder
                    onRecordingComplete={handleRecordingComplete}
                    isRecording={isRecording}
                    setIsRecording={setIsRecording}
                />

                {audioBlob && !isRecording && (
                    <Box
                        sx={{
                            mt: 3,
                            textAlign: 'center',
                            animation: 'fadeIn 0.5s ease-in-out',
                            '@keyframes fadeIn': {
                                from: { opacity: 0, transform: 'translateY(10px)' },
                                to: { opacity: 1, transform: 'translateY(0)' },
                            },
                        }}
                    >
                        <Typography variant="body1" color="success.main" sx={{ mb: 2, fontWeight: 600 }}>
                            ✓ Recording complete!
                        </Typography>
                        <Button
                            variant="contained"
                            size="large"
                            onClick={handleSubmit}
                            disabled={isLoading}
                            sx={{
                                minWidth: 200,
                                py: 1.5,
                                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                                },
                            }}
                        >
                            {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Submit for Evaluation'}
                        </Button>
                    </Box>
                )}
            </Paper>
        </Container>
    );
};

export default PracticePage;
