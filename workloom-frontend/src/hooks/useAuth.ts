import { useMutation, useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/auth.service';
import { useAuthStore } from '@/store/authStore';
import { showToast } from '@/components/ui/Toast';
import { LoginCredentials, SignupData } from '@/types';

export function useLogin() {
  const router = useRouter();
  const { setAuth } = useAuthStore();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onSuccess: (data) => {
      setAuth(data.user, data.access, data.refresh);
      showToast('Login successful!', 'success');
      router.push('/dashboard');
    },
    onError: (error: any) => {
      const message = error.response?.data?.detail || 
                     error.response?.data?.non_field_errors?.[0] ||
                     'Login failed. Please check your credentials.';
      showToast(message, 'error');
    },
  });
}

export function useSignup() {
  const router = useRouter();
  const { setAuth } = useAuthStore();

  return useMutation({
    mutationFn: async (data: SignupData) => {
      // First register
      await authService.signup(data);
      // Then auto-login
      return authService.login({
        email: data.email,
        password: data.password,
      });
    },
    onSuccess: (data) => {
      setAuth(data.user, data.access, data.refresh);
      showToast('Account created successfully!', 'success');
      router.push('/dashboard');
    },
    onError: (error: any) => {
      const errorData = error.response?.data;
      const message = errorData?.email?.[0] || 
                     errorData?.username?.[0] ||
                     errorData?.password?.[0] ||
                     errorData?.detail ||
                     'Signup failed. Please try again.';
      showToast(message, 'error');
    },
  });
}

export function useCurrentUser() {
  const { user } = useAuthStore();

  return useQuery({
    queryKey: ['currentUser'],
    queryFn: authService.getCurrentUser,
    enabled: !!user,
    retry: false,
  });
}

export function useLogout() {
  const router = useRouter();
  const { clearAuth } = useAuthStore();

  return () => {
    authService.logout();
    clearAuth();
    showToast('Logged out successfully', 'info');
    router.push('/login');
  };
}
