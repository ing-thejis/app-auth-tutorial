export enum UserRole {
  USER = 'USER',
  ADMIN = 'ADMIN'
}

export interface UserProfile {
  firstName: string;
  lastName?: string | null;
  avatarUrl?: string | null;
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  profile: UserProfile | null;
}

export interface AuthData {
  user: User;
  token: string;
}

export interface ApiResponse<T> {
  status: string;
  data: T;
  message?: string;
}
