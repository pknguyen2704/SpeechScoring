import React, { useRef, useEffect } from 'react';
import { Box } from '@mui/material';

const AudioWaveform = ({ stream, isRecording }) => {
    const canvasRef = useRef(null);
    const animationRef = useRef(null);
    const analyserRef = useRef(null);
    const audioContextRef = useRef(null);

    useEffect(() => {
        if (!stream || !isRecording) {
            // Stop animation when not recording
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
            // Clear canvas
            if (canvasRef.current) {
                const canvas = canvasRef.current;
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
            return;
        }

        // Set up audio context and analyser
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const analyser = audioContext.createAnalyser();
        const source = audioContext.createMediaStreamSource(stream);

        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.8;
        source.connect(analyser);

        audioContextRef.current = audioContext;
        analyserRef.current = analyser;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);

        const draw = () => {
            if (!isRecording) return;

            animationRef.current = requestAnimationFrame(draw);

            analyser.getByteFrequencyData(dataArray);

            // Clear canvas with gradient background
            const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
            gradient.addColorStop(0, '#f0f9ff');
            gradient.addColorStop(1, '#e0e7ff');
            ctx.fillStyle = gradient;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw waveform bars
            const barWidth = (canvas.width / bufferLength) * 2.5;
            let barHeight;
            let x = 0;

            for (let i = 0; i < bufferLength; i++) {
                barHeight = (dataArray[i] / 255) * canvas.height * 0.8;

                // Create gradient for bars
                const barGradient = ctx.createLinearGradient(0, canvas.height - barHeight, 0, canvas.height);
                barGradient.addColorStop(0, '#8b5cf6');
                barGradient.addColorStop(0.5, '#6366f1');
                barGradient.addColorStop(1, '#3b82f6');

                ctx.fillStyle = barGradient;

                // Draw bar with rounded top
                const radius = 3;
                const barY = canvas.height - barHeight;

                ctx.beginPath();
                ctx.moveTo(x + radius, barY);
                ctx.lineTo(x + barWidth - radius, barY);
                ctx.quadraticCurveTo(x + barWidth, barY, x + barWidth, barY + radius);
                ctx.lineTo(x + barWidth, canvas.height);
                ctx.lineTo(x, canvas.height);
                ctx.lineTo(x, barY + radius);
                ctx.quadraticCurveTo(x, barY, x + radius, barY);
                ctx.closePath();
                ctx.fill();

                x += barWidth + 2;
            }

            // Add glow effect
            ctx.shadowBlur = 10;
            ctx.shadowColor = 'rgba(99, 102, 241, 0.3)';
        };

        draw();

        return () => {
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
            if (audioContextRef.current) {
                audioContextRef.current.close();
            }
        };
    }, [stream, isRecording]);

    return (
        <Box
            sx={{
                width: '100%',
                maxWidth: 600,
                height: 150,
                borderRadius: 2,
                overflow: 'hidden',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                border: '2px solid #6366f1',
            }}
        >
            <canvas
                ref={canvasRef}
                width={600}
                height={150}
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'block',
                }}
            />
        </Box>
    );
};

export default AudioWaveform;
