import axios from 'axios';

// API client for frontend requests
export const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Types matching Prisma schema
export interface Patient {
  id: number;
  fileNumber: string;
  firstName: string;
  lastName: string;
  birthDate: string | null;
  age: number | null;
  gender: 'MALE' | 'FEMALE';
  phone: string | null;
  emergencyPhone: string | null;
  address: string | null;
  city: string | null;
  email: string | null;
  isActive: boolean;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  _count?: {
    analyzes: number;
  };
}

export interface CreatePatientInput {
  firstName: string;
  lastName: string;
  birthDate?: string;
  age?: number;
  gender: 'MALE' | 'FEMALE';
  phone?: string;
  emergencyPhone?: string;
  address?: string;
  city?: string;
  email?: string;
  notes?: string;
}

export interface UpdatePatientInput extends Partial<CreatePatientInput> {
  isActive?: boolean;
}

// API functions
export const patientsApi = {
  getAll: async (params?: { search?: string; gender?: string }) => {
    const response = await api.get<Patient[]>('/patients', { params });
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get<Patient>(`/patients/${id}`);
    return response.data;
  },

  create: async (data: CreatePatientInput) => {
    const response = await api.post<Patient>('/patients', data);
    return response.data;
  },

  update: async (id: number, data: UpdatePatientInput) => {
    const response = await api.put<Patient>(`/patients/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    await api.delete(`/patients/${id}`);
  },
};
