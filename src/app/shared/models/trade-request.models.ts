import { AuthUser } from './auth.models';

export interface TradeRequestItem {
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

export interface CreateTradeRequestPayload {
  clientName: string;
  operationType: string;
  instrument: string;
  amount: number;
  currency: string;
  priority?: string;
  notes?: string;
}

export interface UpdateTradeRequestPayload {
  clientName?: string;
  operationType?: string;
  instrument?: string;
  amount?: number;
  currency?: string;
  priority?: string;
  notes?: string;
}

export interface UpdateTradeRequestStatusPayload {
  status: string;
}

export interface AssignTradeRequestPayload {
  assignedTo: string;
}

export interface ReviewCompliancePayload {
  complianceStatus: string;
  notes?: string;
}

export interface TradeRequestsListResponse {
  success: boolean;
  message: string;
  data: TradeRequestItem[];
}

export interface TradeRequestDetailResponse {
  success: boolean;
  message: string;
  data: TradeRequestItem;
}

export interface CreateTradeRequestResponse {
  success: boolean;
  message: string;
  data: TradeRequestItem;
}

export interface UpdateTradeRequestResponse {
  success: boolean;
  message: string;
  data: TradeRequestItem;
}
