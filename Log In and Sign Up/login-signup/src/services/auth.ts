// Auth service for handling authentication logic

import { apiService } from './api.ts';

interface User {
  id: string;
  email: string;
  persona?: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
}

class AuthService {
  private authState: AuthState = { token: null, user: null };

  // Secure storage simulation (use localStorage for now)
  private storage = {
    getItem: (key: string) => localStorage.getItem(key),
    setItem: (key: string, value: string) => localStorage.setItem(key, value),
    removeItem: (key: string) => localStorage.removeItem(key),
  };

  // Check auth state
  async checkAuth(): Promise<{ hasSession: boolean; hasPersona: boolean }> {
    const token = this.storage.getItem('session_token');
    if (!token) {
      return { hasSession: false, hasPersona: false };
    }

    const response = await apiService.getMe(token);
    if (response.error) {
      this.logout();
      return { hasSession: false, hasPersona: false };
    }

    this.authState.token = token;
    this.authState.user = response.data as User;
    const hasPersona = !!this.authState.user?.persona;

    return { hasSession: true, hasPersona };
  }

  // Login with email and password
  async login(email: string, password: string): Promise<{ success: boolean; error?: string }> {
    const response = await apiService.login(email, password);
    if (response.error) {
      return { success: false, error: response.error };
    }

    const { session_token, user } = response.data as any;
    this.setAuthState(session_token, user);
    return { success: true };
  }

  // Register with email and password
  async register(email: string, password: string): Promise<{ success: boolean; error?: string }> {
    const response = await apiService.register(email, password);
    if (response.error) {
      return { success: false, error: response.error };
    }

    // After register, might need to login or handle verification
    return { success: true };
  }

  // Send magic link
  async sendMagicLink(email: string): Promise<{ success: boolean; error?: string }> {
    const response = await apiService.sendMagicLink(email);
    if (response.error) {
      return { success: false, error: response.error };
    }
    return { success: true };
  }

  // Exchange token (for magic link or OAuth)
  async exchangeToken(token: string): Promise<{ success: boolean; error?: string }> {
    const response = await apiService.exchangeToken(token);
    if (response.error) {
      return { success: false, error: response.error };
    }

    const { session_token, user } = response.data as any;
    this.setAuthState(session_token, user);
    return { success: true };
  }

  // Exchange OAuth token
  async exchangeOAuth(provider: string, idToken: string): Promise<{ success: boolean; error?: string }> {
    const response = await apiService.exchangeOAuth(provider, idToken);
    if (response.error) {
      return { success: false, error: response.error };
    }

    const { session_token, user } = response.data as any;
    this.setAuthState(session_token, user);
    return { success: true };
  }

  // Update user persona
  async updatePersona(persona: string): Promise<{ success: boolean; error?: string }> {
    if (!this.authState.token || !this.authState.user) {
      return { success: false, error: 'Not authenticated' };
    }

    const response = await apiService.updateUser(this.authState.user.id, { persona }, this.authState.token);
    if (response.error) {
      return { success: false, error: response.error };
    }

    this.authState.user.persona = persona;
    return { success: true };
  }

  // Complete onboarding
  async completeOnboarding(): Promise<{ success: boolean; error?: string }> {
    if (!this.authState.token || !this.authState.user) {
      return { success: false, error: 'Not authenticated' };
    }

    const response = await apiService.completeOnboarding(this.authState.user.id, this.authState.token);
    if (response.error) {
      return { success: false, error: response.error };
    }

    return { success: true };
  }

  // Logout
  logout() {
    this.storage.removeItem('session_token');
    this.authState = { token: null, user: null };
  }

  private setAuthState(token: string, user: User) {
    this.authState.token = token;
    this.authState.user = user;
    this.storage.setItem('session_token', token);
  }

  getAuthState(): AuthState {
    return { ...this.authState };
  }
}

export const authService = new AuthService();