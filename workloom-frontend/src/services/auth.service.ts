import api from '@/lib/api';
import { LoginCredentials, SignupData, AuthResponse, User } from '@/types';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post('/users/login/', credentials);
    return response.data;
  },

  async signup(data: SignupData): Promise<User> {
    const response = await api.post('/users/register/', data);
    return response.data;
  },

  async getCurrentUser(): Promise<User> {
    const response = await api.get('/users/me/');
    return response.data;
  },

  async refreshToken(refresh: string): Promise<{ access: string }> {
    const response = await api.post('/auth/token/refresh/', { refresh });
    return response.data;
  },

  logout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },
};
