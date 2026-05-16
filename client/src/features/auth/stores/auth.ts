import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import api from '@/config/api';
import type { User, AuthData, ApiResponse } from '../types';

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null);
  const token = ref<string | null>(localStorage.getItem('token'));
  const isAuthenticated = computed(() => !!token.value);

  async function login(credentials: Record<string, string>): Promise<void> {
    const { data } = await api.post<ApiResponse<AuthData>>('/auth/login', credentials);
    user.value = data.data.user;
    token.value = data.data.token;
    localStorage.setItem('token', token.value);
  }

  async function register(payload: Record<string, any>): Promise<void> {
    const { data } = await api.post<ApiResponse<AuthData>>('/auth/register', payload);
    user.value = data.data.user;
    token.value = data.data.token;
    localStorage.setItem('token', token.value);
  }

  function logout(): void {
    user.value = null;
    token.value = null;
    localStorage.removeItem('token');
  }

  return {
    user,
    token,
    isAuthenticated,
    login,
    register,
    logout,
  };
});
