import axios from '../axiosConfig';

export const questionService = {
  async getAllQuestions() {
    const response = await axios.get('/question');
    return response.data;
  },

  async getQuestionById(questionId) {
    const response = await axios.get(`/question/${questionId}`);
    return response.data;
  },

  async createQuestion(questionData) {
    const response = await axios.post('/question/questionPost', questionData);
    return response.data;
  },
};