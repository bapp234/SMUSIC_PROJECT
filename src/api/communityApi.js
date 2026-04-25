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

export const communityApi = {
  getFeed: async (category = "all", page = 1, limit = 10) => {
    const res = await axiosClient.get("/community/posts", {
      params: { category, page, limit }
    });
    return res.data;
  },

  search: async (query) => {
    const res = await axiosClient.get("/community/search", {
      params: { query }
    });
    return res.data;
  },

  createPost: async ({
    title = "",
    content,
    tags = [],
    sharedPostId = null,
    attachedTrackId = null,
    shareCount = 0
  }) => {
    const res = await axiosClient.post("/community/posts", {
      Title: title,
      Content: content,
      Tags: tags,
      SharedPostId: sharedPostId,
      AttachedTrackId: attachedTrackId,
      ShareCount: shareCount
    });
    return res.data;
  },

  deletePost: async (postId) => {
    const res = await axiosClient.delete(`/community/posts/${postId}`);
    return res.data;
  },

  hidePost: async (postId) => {
    const res = await axiosClient.post(`/community/posts/${postId}/hide`);
    return res.data;
  },

  incrementView: async (postId) => {
    const res = await axiosClient.post(`/community/posts/${postId}/view`);
    return res.data;
  },

  toggleLike: async (postId) => {
    const res = await axiosClient.post(`/community/posts/${postId}/like`);
    return res.data;
  },

  getComments: async (postId) => {
    const res = await axiosClient.get(`/community/posts/${postId}/comments`);
    return res.data;
  },

  addComment: async (
    postId,
    {
      content,
      imageUrl = null,
      replyToCommentId = null,
      parentId = null,
      replyToUserId = null
    }
  ) => {
    const res = await axiosClient.post(`/community/posts/${postId}/comments`, {
      Content: content,
      ImageUrl: imageUrl,
      ReplyToCommentId: replyToCommentId,
      ParentId: parentId,
      ReplyToUserId: replyToUserId
    });
    return res.data;
  },

  deleteComment: async (commentId) => {
    const res = await axiosClient.delete(`/community/comments/${commentId}`);
    return res.data;
  },

  sharePost: async (postId, shareData = {}) => {
    const normalizedShareData =
      typeof shareData === "string"
        ? {
            title: "Da chia se mot bai viet",
            content: shareData
          }
        : shareData;

    const {
      title = "Da chia se mot bai viet",
      content = "",
      tags = [],
      sharedPostId = postId,
      attachedTrackId = null,
      shareCount = 0
    } = normalizedShareData;

    const res = await axiosClient.post(`/community/posts/${postId}/share`, {
      Title: title,
      Content: content,
      Tags: tags,
      SharedPostId: sharedPostId,
      AttachedTrackId: attachedTrackId,
      ShareCount: shareCount
    });
    return res.data;
  },

  toggleFollow: async (targetUserId) => {
    const res = await axiosClient.post(`/community/users/${targetUserId}/follow`);
    return res.data;
  },

  followOrUnfollow: async (targetUserId) => {
    const res = await axiosClient.post(`/community/users/${targetUserId}/follow`);
    return res.data;
  },

  submitReport: async ({ targetId, targetType = "Post", reason }) => {
    const res = await axiosClient.post("/community/reports", {
      TargetId: targetId,
      TargetType: targetType,
      Reason: reason
    });
    return res.data;
  },

  report: async ({ targetId, targetType = "Post", reason }) => {
    const res = await axiosClient.post("/community/reports", {
      TargetId: targetId,
      TargetType: targetType,
      Reason: reason
    });
    return res.data;
  }
};
