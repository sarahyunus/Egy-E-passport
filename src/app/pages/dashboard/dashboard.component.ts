// src/app/pages/dashboard/dashboard.component.ts
import {
  ChangeDetectionStrategy, Component, DestroyRef, OnInit, PLATFORM_ID,
  computed, inject, signal
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ToastrService } from 'ngx-toastr';
import { finalize } from 'rxjs/operators';

import { WalletService } from '../../features/wallet/services/wallet.service';
import { ApplicationService } from '../../features/applications/services/application.service';
import { DocumentService } from '../../services/document.service';
import { AuthService } from '../../services/auth.service';

// Simple dashboard component that works with SSR
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-container">
      <h1>Dashboard</h1>
      <p>Welcome to Egyptian E-Passport Application</p>
      <p style="color: #666; font-size: 14px;">
        💡 Tip: Use QUICK_START.md for API testing via console or curl
      </p>
      
      <div class="status" *ngIf="isLoading()">
        Loading dashboard data...
      </div>
      
      <div class="content" *ngIf="!isLoading()">
        <div class="card">
          <h2>Your Applications</h2>
          <p>
            You have {{ applications().length || 0 }} application(s)
          </p>
        </div>

        <div class="card">
          <h2>Your Notifications</h2>
          <p>Check your notifications for updates</p>
        </div>

        <div class="card">
          <h2>Your Wallet</h2>
          <p>View your passport and QR code</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .card {
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 20px;
      margin: 15px 0;
      background: #f9f9f9;
    }
    .status {
      padding: 20px;
      background: #e3f2fd;
      border-radius: 8px;
      color: #1976d2;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  private readonly walletService = inject(WalletService);
  private readonly appService = inject(ApplicationService);
  private readonly docService = inject(DocumentService);
  private readonly authService = inject(AuthService);
  private readonly toastr = inject(ToastrService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);

  readonly applications = signal<any[]>([]);
  readonly isLoading = signal(true);

  ngOnInit(): void {
    // Only load data in browser, not during SSR
    if (isPlatformBrowser(this.platformId)) {
      this.loadDashboardData();
    } else {
      this.isLoading.set(false);
    }
  }

  loadDashboardData(): void {
    // Load applications
    this.appService.getAllApplications()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isLoading.set(false))
      )
      .subscribe({
        next: apps => this.applications.set(apps),
        error: (err) => {
          console.error('Failed to load dashboard:', err);
          this.toastr.error('Failed to load dashboard data');
        }
      });
  }
}
