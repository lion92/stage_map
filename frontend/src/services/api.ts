import axios from 'axios';
import type { User, Entreprise, Stage, Filiere, LoginCredentials, RegisterData } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Interceptor pour ajouter le token JWT à chaque requête
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: async (credentials: LoginCredentials) => {
    const response = await api.post<{ success: boolean; accessToken: string; user: User }>('/auth/login', credentials);
    return response.data;
  },

  register: async (data: RegisterData) => {
    const response = await api.post<{ success: boolean; message: string; userId: number }>('/auth/register', data);
    return response.data;
  },

  checkAuth: async () => {
    const response = await api.get<{ loggedIn: boolean; user?: User }>('/auth/check');
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get<User>('/auth/profile');
    return response.data;
  },
};

// Entreprises API
export const entreprisesAPI = {
  getAll: async (filiere?: string, annee?: string) => {
    const params = new URLSearchParams();
    if (filiere) params.append('filiere', filiere);
    if (annee) params.append('annee', annee);

    const response = await api.get<Entreprise[]>(`/entreprises?${params.toString()}`);
    return response.data;
  },

  getOne: async (id: number, annee?: string) => {
    const params = annee ? `?annee=${annee}` : '';
    const response = await api.get<Entreprise>(`/entreprises/${id}${params}`);
    return response.data;
  },

  create: async (data: Partial<Entreprise>) => {
    const response = await api.post<{ success: boolean; id: number; message: string }>('/entreprises', data);
    return response.data;
  },

  update: async (id: number, data: Partial<Entreprise>) => {
    const response = await api.put<{ success: boolean; message: string }>(`/entreprises/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete<{ success: boolean; message: string }>(`/entreprises/${id}`);
    return response.data;
  },
};

// Stages API
export const stagesAPI = {
  getAll: async (annee?: string) => {
    const params = annee ? `?annee=${annee}` : '';
    const response = await api.get<Stage[]>(`/stages${params}`);
    return response.data;
  },

  createOrUpdate: async (data: Partial<Stage>) => {
    const response = await api.post<{ success: boolean; message: string; id: number }>('/stages', data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await api.delete<{ success: boolean; message: string }>(`/stages/${id}`);
    return response.data;
  },
};

// Filières API
export const filieresAPI = {
  getAll: async () => {
    const response = await api.get<Filiere[]>('/filieres');
    return response.data;
  },
};

export default api;
