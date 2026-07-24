import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastrService } from 'ngx-toastr';

import { WalletService } from '../../features/wallet/services/wallet.service';
import { ApplicationService } from '../../features/applications/services/application.service';
import { PassportData, QRCodeData } from '../../shared/models/wallet.model';
import { Application } from '../../shared/models/application.model';

const TOTAL_DASHBOARD_REQUESTS = 3;

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  private readonly walletService = inject(WalletService);
  private readonly applicationService = inject(ApplicationService);
  private readonly toastr = inject(ToastrService);
  private readonly destroyRef = inject(DestroyRef);

  readonly passportData = signal<PassportData | null>(null);
  readonly qrCodeData = signal<QRCodeData | null>(null);
  readonly applications = signal<Application[]>([]);
  readonly isLoading = signal(false);
  readonly isRefreshingQr = signal(false);

  private pendingRequests = 0;

  readonly passportNumber = computed(() => this.passportData()?.number ?? '');
  readonly passportStatus = computed(() => this.passportData()?.status ?? '');
  readonly isPassportValid = computed(() => {
    const data = this.passportData();
    if (!data) return false;
    return data.status === 'valid' && new Date(data.expiryDate).getTime() > Date.now();
  });

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.isLoading.set(true);
    this.pendingRequests = TOTAL_DASHBOARD_REQUESTS;

    this.walletService
      .getPassport()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.passportData.set(data);
          this.requestFinished();
        },
        error: () => {
          this.toastr.error('تعذر تحميل بيانات الجواز');
          this.requestFinished();
        },
      });

    this.walletService
      .getQRCode()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.qrCodeData.set(data);
          this.requestFinished();
        },
        error: () => {
          this.toastr.error('تعذر تحميل رمز QR');
          this.requestFinished();
        },
      });

    this.applicationService
      .getAllApplications()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (apps) => {
          this.applications.set(apps);
          this.requestFinished();
        },
        error: () => {
          this.toastr.error('تعذر تحميل الطلبات');
          this.requestFinished();
        },
      });
  }

  refreshQRCode(): void {
    this.isRefreshingQr.set(true);
    this.walletService
      .refreshQRCode()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => {
          this.qrCodeData.set(data);
          this.isRefreshingQr.set(false);
          this.toastr.success('تم تحديث رمز QR بنجاح');
        },
        error: () => {
          this.isRefreshingQr.set(false);
          this.toastr.error('فشل تحديث رمز QR');
        },
      });
  }

  private requestFinished(): void {
    this.pendingRequests -= 1;
    if (this.pendingRequests <= 0) {
      this.isLoading.set(false);
    }
  }
}
