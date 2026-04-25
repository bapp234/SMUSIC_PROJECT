import axiosClient from './axiosClient';

export const genreApi = {
  getAll: async () => {
    try {
      const response = await axiosClient.get('/Genres');
      return response.data;
    } catch (error) {
      console.error('Error fetching genres:', error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await axiosClient.get(`/Genres/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching genre:', error);
      throw error;
    }
  },

  create: async (name) => {
    try {
      const response = await axiosClient.post('/Genres', { name });
      return response.data;
    } catch (error) {
      console.error('Error creating genre:', error);
      throw error;
    }
  },
};
