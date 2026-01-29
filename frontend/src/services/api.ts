import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const diseasePredictionAPI = {
  predict: (symptoms: string[]) =>
    api.post('/predict-disease', { symptoms }),
  getInfo: (disease: string) =>
    api.get(`/disease-info/${disease}`),
}

export const drugRecommendationAPI = {
  getMedicines: () =>
    api.get('/medicines'),
  recommend: (medicine: string) =>
    api.get(`/recommend-drugs/${medicine}`),
  getDescription: (medicine: string) =>
    api.get(`/medicine-description/${medicine}`),
}

export const heartDiseaseAPI = {
  assess: (data: Record<string, any>) =>
    api.post('/heart-disease-risk', data),
}

export const chatbotAPI = {
  sendMessage: (message: string) =>
    api.post('/chat', { message }),
}

export default api
