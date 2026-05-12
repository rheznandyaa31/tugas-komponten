export interface User {
  id: number;
  username: string;
}

export interface LoginCredentials {
  username: string;
  password?: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
}
