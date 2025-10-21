import axios from '../axiosConfig';

export const answerService = {
  async getAnswers(questionId) {
    try {
      const response = await axios.get(`/answer/${questionId}`);
      return response.data;
    } catch (error) {
      console.error('Get answers error:', error);
      throw error;
    }
  },

  async createAnswer(answerData) {
    try {
      // Make sure the data structure matches backend expectations
      const response = await axios.post('/answer', answerData);
      return response.data;
    } catch (error) {
      console.error('Create answer error:', error);
      throw error;
    }
  },
};