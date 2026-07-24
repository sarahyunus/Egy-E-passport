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
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastrService } from 'ngx-toastr';
import { finalize } from 'rxjs/operators';

import { WalletService } from './services/wallet.service';
import { PassportData, QRCodeData } from '../../shared/models/wallet.model';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wallet.component.html',
  styleUrl: './wallet.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WalletComponent implements OnInit {
  private readonly walletService = inject(WalletService);
  private readonly toastr = inject(ToastrService);
  private readonly destroyRef = inject(DestroyRef);

  readonly passport = signal<PassportData | null>(null);
  readonly qrCode = signal<QRCodeData | null>(null);
  readonly isLoading = signal(false);
  readonly isRefreshingQr = signal(false);
  readonly loadError = signal<string | null>(null);

  readonly isPassportValid = computed(() => {
    const data = this.passport();
    if (!data) return false;
    return data.status === 'valid' && new Date(data.expiryDate).getTime() > Date.now();
  });

  ngOnInit(): void {
    this.loadWalletData();
  }

  loadWalletData(): void {
    this.isLoading.set(true);
    this.loadError.set(null);

    this.walletService
      .getPassport()
      .pipe(
        finalize(() => this.isLoading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (data) => this.passport.set(data),
        error: () => {
          this.loadError.set('تعذر تحميل بيانات الجواز. يرجى المحاولة مرة أخرى.');
        },
      });

    this.walletService
      .getQRCode()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => this.qrCode.set(data),
        error: () => {
          this.toastr.error('تعذر تحميل رمز QR');
        },
      });
  }

  refreshQrCode(): void {
    this.isRefreshingQr.set(true);
    this.walletService
      .refreshQRCode()
      .pipe(
        finalize(() => this.isRefreshingQr.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (data) => {
          this.qrCode.set(data);
          this.toastr.success('تم تحديث رمز QR بنجاح');
        },
        error: () => {
          this.toastr.error('فشل تحديث رمز QR');
        },
      });
  }
}
