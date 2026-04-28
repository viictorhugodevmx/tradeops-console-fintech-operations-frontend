import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe, TitleCasePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TradeRequestsService } from '../../../../core/services/trade-requests.service';
import { TradeRequestItem } from '../../../../shared/models/trade-request.models';

@Component({
  selector: 'app-trade-requests-list',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, DatePipe, TitleCasePipe, ReactiveFormsModule],
  templateUrl: './trade-requests-list.component.html',
  styleUrl: './trade-requests-list.component.scss',
})
export class TradeRequestsListComponent implements OnInit {
  private readonly tradeRequestsService = inject(TradeRequestsService);
  private readonly fb = inject(FormBuilder);

  readonly isLoading = signal(true);
  readonly errorMessage = signal('');
  readonly tradeRequests = signal<TradeRequestItem[]>([]);

  readonly isCreateOpen = signal(false);
  readonly isSubmitting = signal(false);
  readonly createErrorMessage = signal('');

  readonly createForm = this.fb.group({
    clientName: ['', [Validators.required]],
    operationType: ['buy', [Validators.required]],
    instrument: ['', [Validators.required]],
    amount: [null as number | null, [Validators.required, Validators.min(1)]],
    currency: ['MXN', [Validators.required]],
    priority: ['medium', [Validators.required]],
    notes: [''],
  });

  ngOnInit(): void {
    this.loadTradeRequests();
  }

  loadTradeRequests(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.tradeRequestsService.getTradeRequests().subscribe({
      next: (response) => {
        this.tradeRequests.set(response.data);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set(
          error?.error?.message || 'Could not load trade requests.'
        );
        this.isLoading.set(false);
      },
    });
  }

  openCreatePanel(): void {
    this.isCreateOpen.set(true);
    this.createErrorMessage.set('');
  }

  closeCreatePanel(): void {
    this.isCreateOpen.set(false);
    this.isSubmitting.set(false);
    this.createErrorMessage.set('');
    this.createForm.reset({
      clientName: '',
      operationType: 'buy',
      instrument: '',
      amount: null,
      currency: 'MXN',
      priority: 'medium',
      notes: '',
    });
  }

  onCreateSubmit(): void {
    if (this.createForm.invalid) {
      this.createForm.markAllAsTouched();
      return;
    }

    const { clientName, operationType, instrument, amount, currency, priority, notes } =
      this.createForm.getRawValue();

    if (
      !clientName ||
      !operationType ||
      !instrument ||
      amount === null ||
      !currency ||
      !priority
    ) {
      return;
    }

    this.isSubmitting.set(true);
    this.createErrorMessage.set('');

    this.tradeRequestsService
      .createTradeRequest({
        clientName,
        operationType,
        instrument,
        amount,
        currency,
        priority,
        notes: notes || '',
      })
      .subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.closeCreatePanel();
          this.loadTradeRequests();
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.createErrorMessage.set(
            error?.error?.message || 'Could not create trade request.'
          );
        },
      });
  }
}
