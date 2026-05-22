import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import api from '../lib/api'

export function useCurrentUser() {
  return useQuery({
    queryKey: ['currentUser'],
    queryFn: async () => {
      const { data } = await api.get('/api/v1/auth/me/')
      return data
    },
    retry: false,
    staleTime: 1000 * 60 * 5,
  })
}

export function useLogin() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (credentials) => {
      const response = await api.post('/api/v1/auth/login/', credentials)
      window.localStorage.setItem('finboma_access', response.data.access)
      window.localStorage.setItem('finboma_refresh', response.data.refresh)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUser'] })
    },
  })
}

export function useRegister() {
  return useMutation({
    mutationFn: async (payload) => {
      const { data } = await api.post('/api/v1/auth/register/', payload)
      return data
    },
  })
}

export function signOut() {
  window.localStorage.removeItem('finboma_access')
  window.localStorage.removeItem('finboma_refresh')
}
