import axiosClient from './axiosClient';

export const albumApi = {
  /**
   * Lấy chi tiết album theo ID (kèm danh sách tracks)
   * @param {string} albumId - ID của album (GUID)
   * @returns {Promise} Album object with tracks
   */
  getAlbumById: async (albumId) => {
    try {
      const response = await axiosClient.get(`/Albums/${albumId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching album ${albumId}:`, error);
      throw error;
    }
  },

  /**
   * Lấy danh sách tất cả albums (có phân trang)
   * @param {number} page - Trang hiện tại
   * @param {number} limit - Số album trên mỗi trang
   * @returns {Promise} Danh sách albums
   */
  getAlbums: async (page = 1, limit = 20) => {
    try {
      const response = await axiosClient.get('/Albums', {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching albums:', error);
      throw error;
    }
  },

  /**
   * Lấy albums của một artist cụ thể
   * @param {string} artistId - ID của artist (GUID)
   * @returns {Promise} Danh sách albums của artist
   */
  getAlbumsByArtist: async (artistId) => {
    try {
      const response = await axiosClient.get(`/Albums/artist/${artistId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching albums for artist ${artistId}:`, error);
      throw error;
    }
  },

  /**
   * Tạo album mới (cần authorization)
   * @param {object} albumData - Dữ liệu album { title, artistId, genreId, releaseDate, coverUrl }
   * @returns {Promise} Album vừa tạo
   */
  createAlbum: async (albumData) => {
    try {
      const response = await axiosClient.post('/Albums', albumData, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      console.error('Error creating album:', error);
      throw error;
    }
  },

  /**
   * Cập nhật album (cần authorization)
   * @param {string} albumId - ID của album
   * @param {object} albumData - Dữ liệu cập nhật
   * @returns {Promise} Album sau khi cập nhật
   */
  updateAlbum: async (albumId, albumData) => {
    try {
      const response = await axiosClient.put(`/Albums/${albumId}`, albumData, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      console.error(`Error updating album ${albumId}:`, error);
      throw error;
    }
  },

  /**
   * Xóa album (cần authorization)
   * @param {string} albumId - ID của album
   * @returns {Promise} Thông báo xóa thành công
   */
  deleteAlbum: async (albumId) => {
    try {
      const response = await axiosClient.delete(`/Albums/${albumId}`, {
        withCredentials: true,
      });
      return response.data;
    } catch (error) {
      console.error(`Error deleting album ${albumId}:`, error);
      throw error;
    }
  },
};
