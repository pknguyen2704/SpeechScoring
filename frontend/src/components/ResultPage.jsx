import React from 'react';
import {
    Box,
    Card,
    CardContent,
    Typography,
    Button,
    Container,
    LinearProgress,
    Chip,
    Divider,
    Alert,
} from '@mui/material';
import {
    CheckCircle,
    Error as ErrorIcon,
    ArrowForward,
    Refresh,
} from '@mui/icons-material';
import ErrorHighlight from './ErrorHighlight';
import RecommendationCard from './RecommendationCard';

const ResultPage = ({ result, originalSentence, onNewSentence, onPracticeRecommendation }) => {
    const getScoreColor = (score) => {
        if (score >= 90) return 'success';
        if (score >= 70) return 'primary';
        if (score >= 50) return 'warning';
        return 'error';
    };

    const getScoreMessage = (score) => {
        if (score >= 90) return 'Excellent! 🎉';
        if (score >= 70) return 'Good job! 👍';
        if (score >= 50) return 'Keep practicing! 💪';
        return 'Let\'s try again! 🎯';
    };

    const renderSentenceWithErrors = () => {
        const words = originalSentence.split(' ');
        const errorMap = new Map();

        result.errors.forEach(error => {
            if (error.expected) {
                const index = words.findIndex((w, i) =>
                    w.toLowerCase().replace(/[^\w]/g, '') === error.expected.toLowerCase() && !errorMap.has(i)
                );
                if (index !== -1) {
                    errorMap.set(index, error);
                }
            }
        });

        return (
            <Box sx={{ fontSize: '1.5rem', lineHeight: 2, textAlign: 'center', my: 3 }}>
                {words.map((word, index) => (
                    <ErrorHighlight
                        key={index}
                        word={word}
                        error={errorMap.get(index)}
                        isError={errorMap.has(index)}
                    />
                ))}
            </Box>
        );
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
                    Your Results
                </Typography>
            </Box>

            {/* Score Card */}
            <Card
                sx={{
                    mb: 3,
                    background: `linear-gradient(135deg, ${result.score >= 90 ? '#d1fae5' :
                        result.score >= 70 ? '#dbeafe' :
                            result.score >= 50 ? '#fef3c7' : '#fee2e2'
                        } 0%, ${result.score >= 90 ? '#a7f3d0' :
                            result.score >= 70 ? '#bfdbfe' :
                                result.score >= 50 ? '#fde68a' : '#fecaca'
                        } 100%)`,
                    border: `3px solid ${result.score >= 90 ? '#10b981' :
                        result.score >= 70 ? '#3b82f6' :
                            result.score >= 50 ? '#f59e0b' : '#ef4444'
                        }`,
                }}
            >
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>
                        {result.score}
                        <Typography component="span" variant="h4" sx={{ ml: 1 }}>
                            / 100
                        </Typography>
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                        {getScoreMessage(result.score)}
                    </Typography>
                    <LinearProgress
                        variant="determinate"
                        value={result.score}
                        sx={{
                            height: 12,
                            borderRadius: 6,
                            backgroundColor: 'rgba(0,0,0,0.1)',
                            '& .MuiLinearProgress-bar': {
                                borderRadius: 6,
                                background: result.score >= 70
                                    ? 'linear-gradient(90deg, #10b981 0%, #059669 100%)'
                                    : 'linear-gradient(90deg, #f59e0b 0%, #d97706 100%)',
                            },
                        }}
                    />
                </CardContent>
            </Card>

            {/* Transcription */}
            <Card sx={{ mb: 3 }}>
                <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                        What we heard:
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{
                            fontStyle: 'italic',
                            color: 'text.secondary',
                            p: 2,
                            backgroundColor: '#f8fafc',
                            borderRadius: 2,
                        }}
                    >
                        "{result.transcribed_text}"
                    </Typography>
                </CardContent>
            </Card>

            {/* Scoring Breakdown */}
            {result.scoring_breakdown && (
                <Card sx={{ mb: 3, border: '2px solid #6366f1' }}>
                    <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: '#6366f1' }}>
                            📊 Scoring Breakdown
                        </Typography>

                        <Box sx={{ display: 'flex', gap: 3, mb: 2, flexWrap: 'wrap' }}>
                            <Box sx={{ flex: 1, minWidth: 120 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Total Words
                                </Typography>
                                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                                    {result.scoring_breakdown.total_words}
                                </Typography>
                            </Box>
                            <Box sx={{ flex: 1, minWidth: 120 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Correct Words
                                </Typography>
                                <Typography variant="h5" sx={{ fontWeight: 700, color: '#10b981' }}>
                                    {result.scoring_breakdown.correct_words}
                                </Typography>
                            </Box>
                            <Box sx={{ flex: 1, minWidth: 120 }}>
                                <Typography variant="body2" color="text.secondary">
                                    Errors
                                </Typography>
                                <Typography variant="h5" sx={{ fontWeight: 700, color: '#ef4444' }}>
                                    {result.scoring_breakdown.error_count}
                                </Typography>
                            </Box>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        {result.scoring_breakdown.deductions.length > 0 && (
                            <>
                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                                    Deductions:
                                </Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                    {result.scoring_breakdown.deductions.map((deduction, index) => (
                                        <Box
                                            key={index}
                                            sx={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                p: 1.5,
                                                backgroundColor: '#fef2f2',
                                                borderRadius: 1,
                                                border: '1px solid #fecaca',
                                            }}
                                        >
                                            <Typography variant="body2" sx={{ flex: 1 }}>
                                                {deduction.reason}
                                            </Typography>
                                            <Chip
                                                label={`${deduction.points} pts`}
                                                size="small"
                                                sx={{
                                                    backgroundColor: '#ef4444',
                                                    color: 'white',
                                                    fontWeight: 600,
                                                }}
                                            />
                                        </Box>
                                    ))}
                                </Box>
                                <Divider sx={{ my: 2 }} />
                            </>
                        )}

                        <Alert severity="info" sx={{ mt: 2 }}>
                            {result.scoring_breakdown.explanation}
                        </Alert>
                    </CardContent>
                </Card>
            )}

            {/* Error Analysis */}
            {result.errors.length > 0 ? (
                <Card sx={{ mb: 3 }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                            <ErrorIcon color="error" />
                            <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                Error Analysis ({result.errors.length} {result.errors.length === 1 ? 'issue' : 'issues'})
                            </Typography>
                        </Box>

                        <Alert severity="info" sx={{ mb: 2 }}>
                            Hover over highlighted words to see detailed explanations
                        </Alert>

                        {renderSentenceWithErrors()}

                        <Divider sx={{ my: 2 }} />

                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                            {result.errors.map((error, index) => (
                                <Chip
                                    key={index}
                                    label={error.type.replace('_', ' ')}
                                    color={
                                        error.type === 'missing_word' ? 'error' :
                                            error.type === 'extra_word' ? 'warning' :
                                                error.type.includes('_sound') ? 'secondary' : 'error'
                                    }
                                    size="small"
                                />
                            ))}
                        </Box>
                    </CardContent>
                </Card>
            ) : (
                <Card sx={{ mb: 3 }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, textAlign: 'center', justifyContent: 'center' }}>
                            <CheckCircle color="success" sx={{ fontSize: 40 }} />
                            <Typography variant="h6" color="success.main" sx={{ fontWeight: 600 }}>
                                Perfect! No errors detected!
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
            )}

            {/* Recommendation */}
            {result.recommend_sentence && (
                <RecommendationCard
                    recommendation={result.recommend_sentence}
                    onPractice={onPracticeRecommendation}
                />
            )}

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 4 }}>
                <Button
                    variant="outlined"
                    size="large"
                    startIcon={<Refresh />}
                    onClick={onNewSentence}
                    sx={{ minWidth: 180 }}
                >
                    Try Another Sentence
                </Button>
            </Box>
        </Container>
    );
};

export default ResultPage;
