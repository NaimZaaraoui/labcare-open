import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { patientsApi, CreatePatientInput, UpdatePatientInput, Patient } from '@/lib/api';

// Query keys
export const patientKeys = {
  all: ['patients'] as const,
  lists: () => [...patientKeys.all, 'list'] as const,
  list: (filters: { search?: string; gender?: string }) => [...patientKeys.lists(), filters] as const,
  details: () => [...patientKeys.all, 'detail'] as const,
  detail: (id: number) => [...patientKeys.details(), id] as const,
};

// Fetch all patients
export function usePatients(filters?: { search?: string; gender?: string }) {
  return useQuery({
    queryKey: patientKeys.list(filters || {}),
    queryFn: () => patientsApi.getAll(filters),
  });
}

// Fetch single patient
export function usePatient(id: number) {
  return useQuery({
    queryKey: patientKeys.detail(id),
    queryFn: () => patientsApi.getById(id),
    enabled: !!id,
  });
}

// Create patient mutation
export function useCreatePatient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePatientInput) => patientsApi.create(data),
    onSuccess: () => {
      // Invalidate all patient queries to refetch
      queryClient.invalidateQueries({ queryKey: patientKeys.all });
    },
  });
}

// Update patient mutation
export function useUpdatePatient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdatePatientInput }) => 
      patientsApi.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: patientKeys.all });
      queryClient.invalidateQueries({ queryKey: patientKeys.detail(id) });
    },
  });
}

// Delete patient mutation
export function useDeletePatient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => patientsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: patientKeys.all });
    },
  });
}
