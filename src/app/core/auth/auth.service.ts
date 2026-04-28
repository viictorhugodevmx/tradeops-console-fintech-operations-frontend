import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginPayload, LoginResponse, AuthUser, MeResponse } from '../../shared/models/auth.models';
import { UsersListResponse } from '../../shared/models/user.models';

const TOKEN_KEY = 'tradeops_token';
const USER_KEY = 'tradeops_user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  readonly currentUser = signal<AuthUser | null>(this.getStoredUser());

  login(payload: LoginPayload): Observable<LoginResponse> {
    return new Observable<LoginResponse>((subscriber) => {
      this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, payload).subscribe({
        next: (response) => {
          localStorage.setItem(TOKEN_KEY, response.data.token);
          localStorage.setItem(USER_KEY, JSON.stringify(response.data.user));
          this.currentUser.set(response.data.user);
          subscriber.next(response);
          subscriber.complete();
        },
        error: (error) => {
          subscriber.error(error);
        },
      });
    });
  }

  getMe(): Observable<MeResponse> {
    return this.http.get<MeResponse>(`${this.apiUrl}/auth/me`);
  }

  getUsers(): Observable<UsersListResponse> {
    return this.http.get<UsersListResponse>(`${this.apiUrl}/users`);
  }

  restoreSession(): Observable<AuthUser | null> {
    if (!this.getToken()) {
      this.currentUser.set(null);
      return of(null);
    }

    return new Observable<AuthUser | null>((subscriber) => {
      this.getMe().subscribe({
        next: (response) => {
          localStorage.setItem(USER_KEY, JSON.stringify(response.data));
          this.currentUser.set(response.data);
          subscriber.next(response.data);
          subscriber.complete();
        },
        error: () => {
          this.logout();
          subscriber.next(null);
          subscriber.complete();
        },
      });
    });
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  getStoredUser(): AuthUser | null {
    const rawUser = localStorage.getItem(USER_KEY);

    if (!rawUser) {
      return null;
    }

    try {
      return JSON.parse(rawUser) as AuthUser;
    } catch {
      return null;
    }
  }

  getUserName(): string {
    return this.currentUser()?.name || 'User';
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.currentUser.set(null);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
