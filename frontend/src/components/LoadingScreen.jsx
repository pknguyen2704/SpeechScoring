import React from 'react';
import {
    Box,
    Container,
    Typography,
    CircularProgress,
    Card,
    CardContent,
    LinearProgress,
} from '@mui/material';
import { Mic, CloudUpload, Analytics } from '@mui/icons-material';

const LoadingScreen = () => {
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
                    Processing Your Recording
                </Typography>
            </Box>

            <Card
                sx={{
                    mb: 3,
                    background: 'linear-gradient(135deg, #f0f9ff 0%, #e0e7ff 100%)',
                    border: '2px solid #6366f1',
                }}
            >
                <CardContent sx={{ p: 4 }}>
                    {/* Main Loading Spinner */}
                    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                        <CircularProgress
                            size={80}
                            thickness={4}
                            sx={{
                                color: '#6366f1',
                            }}
                        />
                    </Box>

                    {/* Progress Bar */}
                    <LinearProgress
                        sx={{
                            height: 8,
                            borderRadius: 4,
                            mb: 4,
                            backgroundColor: 'rgba(99, 102, 241, 0.1)',
                            '& .MuiLinearProgress-bar': {
                                borderRadius: 4,
                                background: 'linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)',
                            },
                        }}
                    />

                    {/* Status Steps */}
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                p: 2,
                                backgroundColor: 'white',
                                borderRadius: 2,
                                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                            }}
                        >
                            <CloudUpload sx={{ fontSize: 32, color: '#10b981' }} />
                            <Box>
                                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                    Uploading Audio
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Sending your recording to the server...
                                </Typography>
                            </Box>
                        </Box>

                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                p: 2,
                                backgroundColor: 'white',
                                borderRadius: 2,
                                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                            }}
                        >
                            <Mic sx={{ fontSize: 32, color: '#6366f1' }} />
                            <Box>
                                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                    Transcribing Speech
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Converting your audio to text using AI...
                                </Typography>
                            </Box>
                        </Box>

                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 2,
                                p: 2,
                                backgroundColor: 'white',
                                borderRadius: 2,
                                boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                            }}
                        >
                            <Analytics sx={{ fontSize: 32, color: '#8b5cf6' }} />
                            <Box>
                                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                                    Analyzing Pronunciation
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    Evaluating your pronunciation and calculating score...
                                </Typography>
                            </Box>
                        </Box>
                    </Box>

                    {/* Helpful Tip */}
                    <Box
                        sx={{
                            mt: 4,
                            p: 2,
                            backgroundColor: '#fef3c7',
                            borderRadius: 2,
                            border: '1px solid #fbbf24',
                        }}
                    >
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#92400e', mb: 0.5 }}>
                            💡 Did you know?
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Our AI analyzes your pronunciation in real-time, checking for common errors like
                            th-sounds, r-sounds, and word stress patterns.
                        </Typography>
                    </Box>
                </CardContent>
            </Card>
        </Container>
    );
};

export default LoadingScreen;
