export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
}

export interface AuthMeResponse {
  user: AuthUser;
}

export interface LogoutResponse {
  message: string;
}
