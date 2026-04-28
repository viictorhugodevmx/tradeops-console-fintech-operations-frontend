import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe, TitleCasePipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TradeRequestsService } from '../../../../core/services/trade-requests.service';
import { TradeRequestItem } from '../../../../shared/models/trade-request.models';
import { ActivityItem } from '../../../../shared/models/activity.models';

@Component({
  selector: 'app-trade-request-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, CurrencyPipe, DatePipe, TitleCasePipe, ReactiveFormsModule],
  templateUrl: './trade-request-detail.component.html',
  styleUrl: './trade-request-detail.component.scss',
})
export class TradeRequestDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder);
  private readonly tradeRequestsService = inject(TradeRequestsService);

  readonly isLoading = signal(true);
  readonly errorMessage = signal('');
  readonly tradeRequest = signal<TradeRequestItem | null>(null);

  readonly isEditOpen = signal(false);
  readonly isSubmitting = signal(false);
  readonly updateErrorMessage = signal('');

  readonly isActivityLoading = signal(true);
  readonly activityErrorMessage = signal('');
  readonly activity = signal<ActivityItem[]>([]);

  readonly editForm = this.fb.group({
    clientName: ['', [Validators.required]],
    operationType: ['buy', [Validators.required]],
    instrument: ['', [Validators.required]],
    amount: [null as number | null, [Validators.required, Validators.min(1)]],
    currency: ['MXN', [Validators.required]],
    priority: ['medium', [Validators.required]],
    notes: [''],
  });

  private tradeRequestId = '';

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.errorMessage.set('Trade request id is required.');
      this.isLoading.set(false);
      this.isActivityLoading.set(false);
      return;
    }

    this.tradeRequestId = id;
    this.loadTradeRequest(id);
    this.loadActivity(id);
  }

  loadTradeRequest(id: string): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.tradeRequestsService.getTradeRequestById(id).subscribe({
      next: (response) => {
        this.tradeRequest.set(response.data);
        this.patchEditForm(response.data);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set(
          error?.error?.message || 'Could not load trade request detail.'
        );
        this.isLoading.set(false);
      },
    });
  }

  loadActivity(id: string): void {
    this.isActivityLoading.set(true);
    this.activityErrorMessage.set('');

    this.tradeRequestsService.getTradeRequestActivity(id).subscribe({
      next: (response) => {
        this.activity.set(response.data);
        this.isActivityLoading.set(false);
      },
      error: (error) => {
        this.activityErrorMessage.set(
          error?.error?.message || 'Could not load trade request activity.'
        );
        this.isActivityLoading.set(false);
      },
    });
  }

  patchEditForm(item: TradeRequestItem): void {
    this.editForm.patchValue({
      clientName: item.clientName,
      operationType: item.operationType,
      instrument: item.instrument,
      amount: item.amount,
      currency: item.currency,
      priority: item.priority,
      notes: item.notes,
    });
  }

  openEditPanel(): void {
    const current = this.tradeRequest();

    if (!current) {
      return;
    }

    this.patchEditForm(current);
    this.updateErrorMessage.set('');
    this.isEditOpen.set(true);
  }

  closeEditPanel(): void {
    this.isEditOpen.set(false);
    this.isSubmitting.set(false);
    this.updateErrorMessage.set('');
  }

  onEditSubmit(): void {
    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }

    const { clientName, operationType, instrument, amount, currency, priority, notes } =
      this.editForm.getRawValue();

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
    this.updateErrorMessage.set('');

    this.tradeRequestsService
      .updateTradeRequest(this.tradeRequestId, {
        clientName,
        operationType,
        instrument,
        amount,
        currency,
        priority,
        notes: notes || '',
      })
      .subscribe({
        next: (response) => {
          this.tradeRequest.set(response.data);
          this.patchEditForm(response.data);
          this.isSubmitting.set(false);
          this.closeEditPanel();
          this.loadActivity(this.tradeRequestId);
        },
        error: (error) => {
          this.isSubmitting.set(false);
          this.updateErrorMessage.set(
            error?.error?.message || 'Could not update trade request.'
          );
        },
      });
  }
}
