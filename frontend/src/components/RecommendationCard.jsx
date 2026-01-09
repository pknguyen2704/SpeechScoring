import React from 'react';
import {
    Card,
    CardContent,
    Typography,
    Button,
    Box,
} from '@mui/material';
import { ArrowForward, Lightbulb } from '@mui/icons-material';

const RecommendationCard = ({ recommendation, onPractice }) => {
    if (!recommendation) return null;

    return (
        <Card
            sx={{
                background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                border: '2px solid #fbbf24',
                mt: 3,
            }}
        >
            <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Lightbulb sx={{ color: '#d97706', fontSize: 28 }} />
                    <Typography variant="h6" sx={{ color: '#92400e', fontWeight: 700 }}>
                        Recommended Practice
                    </Typography>
                </Box>

                <Typography
                    variant="body1"
                    sx={{
                        color: '#78350f',
                        fontSize: '1.1rem',
                        mb: 2,
                        fontStyle: 'italic',
                        p: 2,
                        backgroundColor: 'rgba(255, 255, 255, 0.5)',
                        borderRadius: 2,
                    }}
                >
                    "{recommendation.text}"
                </Typography>

                <Typography variant="body2" sx={{ color: '#92400e', mb: 2 }}>
                    This sentence will help you practice the sounds you found challenging.
                </Typography>

                <Button
                    variant="contained"
                    endIcon={<ArrowForward />}
                    onClick={onPractice}
                    sx={{
                        backgroundColor: '#f59e0b',
                        '&:hover': {
                            backgroundColor: '#d97706',
                        },
                    }}
                >
                    Practice This Sentence
                </Button>
            </CardContent>
        </Card>
    );
};

export default RecommendationCard;
