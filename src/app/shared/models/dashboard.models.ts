import { AuthUser } from './auth.models';

export interface TradeRequestSummaryItem {
  _id: string;
  folio: string;
  clientName: string;
  operationType: string;
  instrument: string;
  amount: number;
  currency: string;
  status: string;
  priority: string;
  complianceStatus: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
  createdBy: AuthUser;
  assignedTo: AuthUser | null;
}

export interface DashboardSummaryResponse {
  success: boolean;
  message: string;
  data: {
    totals: {
      totalTradeRequests: number;
      totalAmount: number;
    };
    byStatus: {
      pending: number;
      assigned: number;
      in_review: number;
      approved: number;
      rejected: number;
    };
    byComplianceStatus: {
      pending: number;
      approved: number;
      rejected: number;
      needs_info: number;
    };
    recentTradeRequests: TradeRequestSummaryItem[];
  };
}
