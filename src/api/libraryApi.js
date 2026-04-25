import axiosClient from "./axiosClient";
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
export const libraryApi = {
  getHistory: async () => (await axiosClient.get("/Library/history")).data,
  removeHistoryItem: async (id) => (await axiosClient.delete(`/Library/history/${id}`)).data,
  // Thêm dòng này vào
  addTrackToPlaylist: async (playlistId, trackId) => {
    const res = await axiosClient.post(`/Library/personal-playlists/${playlistId}/add-track`, { trackId });
    return res.data;
  },
  getLikedSongs: async () => (await axiosClient.get("/Library/liked-songs")).data,
  unlikeSong: async (id) => (await axiosClient.delete(`/Library/liked-songs/${id}`)).data,
  getPersonalPlaylists: async () => (await axiosClient.get("/Library/personal-playlists")).data,
  createPersonalPlaylist: async (title) => (await axiosClient.post("/Library/personal-playlists", { title })).data,
  renamePersonalPlaylist: async (playlistId, newTitle) => (await axiosClient.put(`/Library/personal-playlists/${playlistId}`, { title: newTitle })).data,
  deletePersonalPlaylist: async (playlistId) => (await axiosClient.delete(`/Library/personal-playlists/${playlistId}`)).data
};