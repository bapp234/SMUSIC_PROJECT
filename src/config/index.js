export const config = {
  googleClientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || '',
  facebookAppId: import.meta.env.VITE_FACEBOOK_APP_ID || '',
  apiBaseUrl: import.meta.env.VITE_API_URL || 'https://localhost:7178/api'
};
