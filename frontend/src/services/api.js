import axios from 'axios';

const api = axios.create({
  baseURL: '',  // Using proxy configured in vite.config.js
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getRandomSentence = async () => {
  const response = await api.get('/sentence/random');
  return response.data;
};

export const evaluatePronunciation = async (audioBlob, sentenceId) => {
  const formData = new FormData();
  formData.append('audio', audioBlob, 'recording.webm');
  formData.append('sentence_id', sentenceId);

  const response = await api.post('/pronunciation/evaluate', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export default api;
