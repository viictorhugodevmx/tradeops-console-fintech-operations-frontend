import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/pages/login/login.component';
import { DashboardHomeComponent } from './features/dashboard/pages/dashboard-home/dashboard-home.component';
import { TradeRequestsListComponent } from './features/trade-requests/pages/trade-requests-list/trade-requests-list.component';
import { TradeRequestDetailComponent } from './features/trade-requests/pages/trade-request-detail/trade-request-detail.component';
import { AppShellComponent } from './core/layout/app-shell/app-shell.component';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [guestGuard],
  },
  {
    path: '',
    component: AppShellComponent,
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        component: DashboardHomeComponent,
      },
      {
        path: 'trade-requests',
        component: TradeRequestsListComponent,
      },
      {
        path: 'trade-requests/:id',
        component: TradeRequestDetailComponent,
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
