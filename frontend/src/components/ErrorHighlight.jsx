import React from 'react';
import { Tooltip, Box, Chip } from '@mui/material';
import { Error as ErrorIcon } from '@mui/icons-material';

const ErrorHighlight = ({ word, error, isError }) => {
    if (!isError) {
        return (
            <Box
                component="span"
                sx={{
                    mx: 0.5,
                    color: 'success.main',
                    fontWeight: 500,
                }}
            >
                {word}
            </Box>
        );
    }

    const getErrorColor = (errorType) => {
        if (errorType === 'missing_word') return 'error';
        if (errorType === 'extra_word') return 'warning';
        if (errorType.includes('_sound')) return 'secondary';
        return 'error';
    };

    return (
        <Tooltip
            title={
                <Box sx={{ p: 1 }}>
                    <Box sx={{ fontWeight: 600, mb: 0.5 }}>
                        {error.type.replace('_', ' ').toUpperCase()}
                    </Box>
                    <Box sx={{ fontSize: '0.875rem' }}>
                        {error.explanation}
                    </Box>
                    {error.actual && error.actual !== error.expected && (
                        <Box sx={{ mt: 1, fontSize: '0.75rem', opacity: 0.9 }}>
                            Expected: <strong>{error.expected}</strong>
                            <br />
                            You said: <strong>{error.actual}</strong>
                        </Box>
                    )}
                </Box>
            }
            arrow
            placement="top"
        >
            <Box
                component="span"
                sx={{
                    mx: 0.5,
                    px: 1,
                    py: 0.5,
                    borderRadius: 1,
                    backgroundColor: `${getErrorColor(error.type)}.light`,
                    color: `${getErrorColor(error.type)}.dark`,
                    fontWeight: 600,
                    cursor: 'pointer',
                    position: 'relative',
                    '&:hover': {
                        backgroundColor: `${getErrorColor(error.type)}.main`,
                        color: 'white',
                    },
                    transition: 'all 0.2s ease-in-out',
                }}
            >
                {word}
            </Box>
        </Tooltip>
    );
};

export default ErrorHighlight;
