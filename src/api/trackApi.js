import axiosClient from './axiosClient';

export const trackApi = {
  getNewReleases: async (page = 1, limit = 20) => {
    try {
      const response = await axiosClient.get('/Tracks/new-releases', {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching new releases:', error);
      throw error;
    }
  },
  uploadTrack: async (formData, onProgressCallback) => {
    const response = await axiosClient.post('/Tracks/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      withCredentials: true,
      onUploadProgress: (progressEvent) => {
        if (onProgressCallback) {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          const fakeProgress = percentCompleted < 100 ? Math.floor(percentCompleted * 0.9) : 90;
          onProgressCallback(fakeProgress);
        }
      },
    });
    if (onProgressCallback) {
      onProgressCallback(100);
    }
    return response.data;
  },
  getUserUploads: async () => {
    try {
      const response = await axiosClient.get('/Tracks/my-uploads');
      return response.data;
    } catch (error) {
      console.error('Error fetching user uploads:', error);
      throw error;
    }
  },
  getGenres: async () => {
    const response = await axiosClient.get('/Genres');
    return response.data;
  },
  takedownTrack: async (trackId, reason) => {
    const response = await axiosClient.post(`/Tracks/${trackId}/takedown`, { reason });
    return response.data;
  },
  warnUser: async (trackId, reason) => {
    const response = await axiosClient.post(`/Tracks/${trackId}/warn`, { reason });
    return response.data;
  },
  searchTracks: async (query) => {
    const response = await axiosClient.get(`/Tracks/search?keyword=${encodeURIComponent(query)}`);
    return response.data;
  },
  getTrendingTracks: async (limit = 20) => {
    try {
      const response = await axiosClient.get(`/Tracks/trending`, {
        params: { limit },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching trending tracks:', error);
      throw error;
    }
  },
  getChart: async (params = {}) => {
    try {
      const { timeFrame = 'month', region = 'all', genreID = null } = params;
      const queryParams = { timeFrame, region };
      if (genreID) {
        queryParams.genreID = genreID;
      }
      const response = await axiosClient.get('/Tracks/Chart', { params: queryParams });
      return response.data;
    } catch (error) {
      console.error('Error fetching chart tracks:', error);
      throw error;
    }
  },
  playTrack: async (trackId) => {
    try {
      const response = await axiosClient.post(`/Tracks/${trackId}/play`);
      return response.data;
    } catch (error) {
      console.warn('Error logging track play:', error);
      return null;
    }
  },
};