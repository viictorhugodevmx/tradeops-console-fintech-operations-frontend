import { AuthUser } from './auth.models';

export interface UsersListResponse {
  success: boolean;
  message: string;
  data: AuthUser[];
}
