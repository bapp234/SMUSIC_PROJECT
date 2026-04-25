import axiosClient from './axiosClient';

export const authApi = {
    login: async (username, password) => {
        try {
            const response = await axiosClient.post('/auth/login', { 
                Username: username, 
                Password: password 
            });
            const { message, user, role } = response.data;
            let finalRole = role || (user?.role ? user.role : null);
            if (finalRole && typeof finalRole === 'object') {
              finalRole = finalRole.roleName;
            }
            return { success: true, message, user, role: finalRole };
        } catch (error) {
            const status = error.response?.status;
            if (status === 401) {
                return { 
                    success: false, 
                    is401: true,
                    message: error.response?.data?.message || "Phiên đăng nhập hết hạn" 
                };
            }
            return { 
                success: false, 
                message: error.response?.data?.message || "Tài khoản hoặc mật khẩu không đúng!" 
            };
        }
    },
    register: async (payload) => {
        try {
            const response = await axiosClient.post('/auth/register', payload);
            return { success: true, message: response.data?.message || "Đăng ký thành công!" };
        } catch (error) {
            let msg = error.response?.data?.message || "Đăng ký thất bại.";
            if (error.response?.data?.errors) {
                const errs = error.response.data.errors;
                msg = Object.values(errs).flat().join(" ");
            }
            return { success: false, message: msg };
        }
    },
    forgotPassword: async (email) => {
        try {
            const response = await axiosClient.post('/auth/forgot-password', { Email: email });
            return { success: true, message: response.data?.message || "Hướng dẫn lấy lại mật khẩu đã được gửi đến email của bạn!" };
        } catch (error) {
            const msg = error.response?.data?.message || "Không thể gửi yêu cầu. Vui lòng thử lại.";
            return { success: false, message: msg };
        }
    },
    resetPassword: async (payload) => {
        try {
            const response = await axiosClient.post('/auth/reset-password', {
                Email: payload.email,
                OtpCode: payload.otpCode,
                NewPassword: payload.newPassword
            });
            return { success: true, message: response.data?.message || "Mật khẩu đã được đặt lại thành công!" };
        } catch (error) {
            const msg = error.response?.data?.message || "Không thể đặt lại mật khẩu. Vui lòng thử lại.";
            return { success: false, message: msg };
        }
    },
    socialLogin: async (provider, providerToken) => {
        if (!providerToken) {
            return {
                success: false,
                message: 'Token not provided. Please try again.'
            };
        }

        try {
            const response = await axiosClient.post('/auth/social-login', {
                Provider: provider,
                ProviderToken: providerToken
            });
            const { message, user, role } = response.data;
            let finalRole = role || (user?.role ? user.role : null);
            if (finalRole && typeof finalRole === 'object') {
              finalRole = finalRole.roleName;
            }

            return { success: true, message, user, role: finalRole };
        } catch (error) {
            const status = error.response?.status;
            if (status === 401) {
                return { 
                    success: false, 
                    is401: true,
                    message: error.response?.data?.message || "Tài khoản không hợp lệ hoặc phiên làm việc hết hạn" 
                };
            }
            return { 
                success: false, 
                message: error.response?.data?.message || "Đăng nhập thất bại. Vui lòng thử lại." 
            };
        }
    },
    logout: async () => {
        try {
            await axiosClient.post('/auth/logout');
            return { success: true };
        } catch (error) {
            return { success: false };
        }
    }
};