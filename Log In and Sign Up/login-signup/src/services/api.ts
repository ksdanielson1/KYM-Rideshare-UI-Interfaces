// API service for making requests to the backend

const API_BASE_URL = process.env.REACT_APP_API_BASE || 'https://api.example.com/v1';

interface ApiResponse<T> {
  data?: T;
  error?: string;
}

class ApiService {
  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { data };
    } catch (error) {
      return { error: (error as Error).message };
    }
  }

  // GET /v1/config
  async getConfig() {
    return this.request('/config');
  }

  // GET /v1/me
  async getMe(token: string) {
    return this.request('/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // POST /v1/auth/register
  async register(email: string, password: string) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  // POST /v1/auth/login
  async login(email: string, password: string) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  // POST /v1/auth/email/magic-link
  async sendMagicLink(email: string) {
    return this.request('/auth/email/magic-link', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  // POST /v1/auth/exchange
  async exchangeToken(token: string) {
    return this.request('/auth/exchange', {
      method: 'POST',
      body: JSON.stringify({ token }),
    });
  }

  // POST /v1/auth/oauth/exchange
  async exchangeOAuth(provider: string, idToken: string) {
    return this.request('/auth/oauth/exchange', {
      method: 'POST',
      body: JSON.stringify({ provider, id_token: idToken }),
    });
  }

  // PATCH /v1/users/{id}
  async updateUser(id: string, data: any, token: string) {
    return this.request(`/users/${id}`, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
  }

  // POST /v1/users/{id}/onboarding
  async completeOnboarding(id: string, token: string) {
    return this.request(`/users/${id}/onboarding`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ step: 'complete' }),
    });
  }

  // POST /v1/points/grant
  async grantPoints(reason: string, token: string) {
    return this.request('/points/grant', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ reason }),
    });
  }
}

export const apiService = new ApiService();