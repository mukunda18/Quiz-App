import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api/',
});

export const getCategories = async () => {
  const response = await api.get('categories/');
  return response.data;
};

export const getQuestions = async (categoryId) => {
  const response = await api.get(`categories/${categoryId}/questions/`);
  return response.data;
};

export const submitQuiz = async (submissions) => {
  const response = await api.post('submit/', { submissions });
  return response.data;
};
