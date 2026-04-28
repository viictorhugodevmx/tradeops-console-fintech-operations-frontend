import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CreateTradeRequestPayload,
  CreateTradeRequestResponse,
  TradeRequestDetailResponse,
  TradeRequestsListResponse,
  UpdateTradeRequestPayload,
  UpdateTradeRequestResponse,
} from '../../shared/models/trade-request.models';
import { TradeRequestActivityResponse } from '../../shared/models/activity.models';

@Injectable({
  providedIn: 'root',
})
export class TradeRequestsService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  getTradeRequests(): Observable<TradeRequestsListResponse> {
    return this.http.get<TradeRequestsListResponse>(`${this.apiUrl}/trade-requests`);
  }

  getTradeRequestById(id: string): Observable<TradeRequestDetailResponse> {
    return this.http.get<TradeRequestDetailResponse>(`${this.apiUrl}/trade-requests/${id}`);
  }

  getTradeRequestActivity(id: string): Observable<TradeRequestActivityResponse> {
    return this.http.get<TradeRequestActivityResponse>(
      `${this.apiUrl}/trade-requests/${id}/activity`
    );
  }

  createTradeRequest(payload: CreateTradeRequestPayload): Observable<CreateTradeRequestResponse> {
    return this.http.post<CreateTradeRequestResponse>(`${this.apiUrl}/trade-requests`, payload);
  }

  updateTradeRequest(
    id: string,
    payload: UpdateTradeRequestPayload
  ): Observable<UpdateTradeRequestResponse> {
    return this.http.patch<UpdateTradeRequestResponse>(
      `${this.apiUrl}/trade-requests/${id}`,
      payload
    );
  }
}
