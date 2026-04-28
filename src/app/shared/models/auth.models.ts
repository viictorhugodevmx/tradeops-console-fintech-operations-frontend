export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthUser {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  role: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: AuthUser;
  };
}

export interface MeResponse {
  success: boolean;
  message: string;
  data: AuthUser;
}
