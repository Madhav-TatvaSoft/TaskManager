export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  confirmPassword?: string;
  roleId?: number; 
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ValidateResponse {
  valid: boolean;
  username?: string;
  userId?: number;
}
