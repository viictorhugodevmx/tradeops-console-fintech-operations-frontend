import { AuthUser } from './auth.models';

export interface ActivityItem {
  _id: string;
  tradeRequestId: string;
  action: string;
  message: string;
  userId: AuthUser | null;
  timestamp: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TradeRequestActivityResponse {
  success: boolean;
  message: string;
  data: ActivityItem[];
}
