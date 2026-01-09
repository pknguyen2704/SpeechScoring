import React, { useState, useRef, useEffect } from 'react';
import {
    Box,
    Button,
    IconButton,
    Typography,
    CircularProgress,
} from '@mui/material';
import {
    Mic,
    Stop,
    FiberManualRecord,
} from '@mui/icons-material';
import AudioWaveform from './AudioWaveform';

const AudioRecorder = ({ onRecordingComplete, isRecording, setIsRecording }) => {
    const [recordingTime, setRecordingTime] = useState(0);
    const [audioStream, setAudioStream] = useState(null);
    const mediaRecorderRef = useRef(null);
    const chunksRef = useRef([]);
    const timerRef = useRef(null);

    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
            if (audioStream) {
                audioStream.getTracks().forEach(track => track.stop());
            }
        };
    }, [audioStream]);

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            chunksRef.current = [];
            setAudioStream(stream);

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    chunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
                onRecordingComplete(blob);
                stream.getTracks().forEach(track => track.stop());
                setAudioStream(null);
            };

            mediaRecorder.start();
            setIsRecording(true);
            setRecordingTime(0);

            // Start timer
            timerRef.current = setInterval(() => {
                setRecordingTime(prev => prev + 1);
            }, 1000);
        } catch (error) {
            console.error('Error accessing microphone:', error);
            alert('Could not access microphone. Please check permissions.');
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
                p: 3,
            }}
        >
            {isRecording ? (
                <>
                    <Box
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            color: 'error.main',
                        }}
                    >
                        <FiberManualRecord
                            sx={{
                                animation: 'pulse 1.5s ease-in-out infinite',
                                '@keyframes pulse': {
                                    '0%, 100%': { opacity: 1 },
                                    '50%': { opacity: 0.5 },
                                },
                            }}
                        />
                        <Typography variant="h6" color="error">
                            Recording... {formatTime(recordingTime)}
                        </Typography>
                    </Box>

                    {/* Real-time Waveform Visualization */}
                    <AudioWaveform stream={audioStream} isRecording={isRecording} />

                    <Button
                        variant="contained"
                        color="error"
                        size="large"
                        startIcon={<Stop />}
                        onClick={stopRecording}
                        sx={{
                            minWidth: 200,
                            py: 1.5,
                        }}
                    >
                        Stop Recording
                    </Button>
                </>
            ) : (
                <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    startIcon={<Mic />}
                    onClick={startRecording}
                    sx={{
                        minWidth: 200,
                        py: 1.5,
                        background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
                        },
                    }}
                >
                    Start Recording
                </Button>
            )}
        </Box>
    );
};

export default AudioRecorder;
