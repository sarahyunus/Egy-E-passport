import { Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { StateService } from '../../core/services/state.service';

@Component({
  selector: 'app-wallet-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-header">
      <div class="welcome-t">🪪 Digital Identity</div>
      <div class="welcome-s">Your digital passport and QR code details</div>
    </div>

    <ng-container [ngSwitch]="currentState()">
      <!-- APPROVED STATE -->
      <ng-container *ngSwitchCase="'APPROVED'">
        <div class="wallet-hero">
          <div class="wpc">
            <div class="badge appr">✅ Approved - Active</div>
            <div class="photo-row">
              <div class="photo">👤</div>
              <div>
                <div class="label">Full Name</div>
                <div class="value">Ahmed Mohamed Ali</div>
                <div class="label" style="margin-top: 8px;">Nationality</div>
                <div class="value">Egyptian</div>
              </div>
            </div>
            <div class="mrz">P&lt;EGYAHMED&lt;&lt;MOHAMED&lt;ALI&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</div>
          </div>
          <div class="qr-section">
            <div class="qr-title">Your QR Code</div>
            <div class="qr-img">🔲</div>
            <div class="qr-timer">⏱️ Expires in <strong>{{ formatTime(qrTimer()) }}</strong></div>
            <button class="btn-refresh" (click)="refreshQR()">🔄 Refresh</button>
          </div>
        </div>

        <!-- Tabs -->
        <div class="tabs">
          <button *ngFor="let tab of tabs" 
                  [class.active]="activeTab() === tab.id"
                  (click)="setActiveTab(tab.id)"
                  class="tab">
            {{ tab.label }}
          </button>
        </div>

        <!-- Tab Content -->
        <div *ngIf="activeTab() === 'passport'" class="card">
          <div class="info-row"><span class="key">Passport Number</span><span class="val mono">A12345678</span></div>
          <div class="info-row"><span class="key">National ID</span><span class="val mono">***-****-1234</span></div>
          <div class="info-row"><span class="key">Date of Birth</span><span class="val">01/03/1989</span></div>
          <div class="info-row"><span class="key">Issued Date</span><span class="val">20/05/2025</span></div>
          <div class="info-row"><span class="key">Expiry Date</span><span class="val">19/05/2035</span></div>
          <div class="info-row"><span class="key">Status</span><span class="val" style="color: #16A34A">✅ Valid</span></div>
        </div>

        <div *ngIf="activeTab() === 'qr'" class="card">
          <div class="info-row"><span class="key">QR Status</span><span class="val" style="color: #16A34A">✅ Active</span></div>
          <div class="info-row"><span class="key">Validity</span><span class="val">3 minutes</span></div>
          <div class="info-row"><span class="key">Auto-Refresh</span><span class="val">✅ Enabled</span></div>
          <div class="info-row"><span class="key">Encryption</span><span class="val">JWT (HS256)</span></div>
        </div>

        <div *ngIf="activeTab() === 'verification'" class="card">
          <div class="info-row"><span class="key">Phone Verified</span><span class="val" style="color: #16A34A">✅ Yes</span></div>
          <div class="info-row"><span class="key">Email Verified</span><span class="val" style="color: #16A34A">✅ Yes</span></div>
          <div class="info-row"><span class="key">Documents Verified</span><span class="val" style="color: #16A34A">✅ 4/4</span></div>
          <div class="info-row"><span class="key">Biometric</span><span class="val" style="color: #F59E0B">⏳ Phase 2</span></div>
        </div>
      </ng-container>

      <!-- OTHER STATES -->
      <ng-container *ngSwitchDefault>
        <div class="card empty-state">
          <div class="icon">{{ getEmptyIcon() }}</div>
          <div class="title">{{ getEmptyTitle() }}</div>
          <div class="desc">{{ getEmptyDesc() }}</div>
          <button *ngIf="currentState() !== 'ZERO'" class="btn-action" (click)="goToRequests()">View Status</button>
        </div>
      </ng-container>
    </ng-container>
  `,
  styles: [`
    .page-header { margin-bottom: 24px; }
    .welcome-t { font-size: 26px; font-weight: 800; margin-bottom: 4px; }
    .welcome-s { font-size: 13.5px; color: #6B7280; }

    .wallet-hero {
      background: linear-gradient(160deg, #1a2e45, #1a3a5c 60%, #0a3d62);
      border-radius: 18px;
      padding: 26px;
      color: white;
      margin-bottom: 18px;
      display: flex;
      gap: 26px;
      flex-wrap: wrap;
    }

    .wpc { min-width: 300px; flex-shrink: 0; }

    .badge {
      display: inline-flex;
      gap: 6px;
      padding: 5px 14px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 700;
      margin-bottom: 12px;
    }

    .badge.appr { background: rgba(22, 163, 74, 0.2); border: 1px solid rgba(22, 163, 74, 0.4); color: #4ADE80; }

    .photo-row {
      display: flex;
      gap: 14px;
      margin-bottom: 14px;
    }

    .photo {
      width: 74px;
      height: 92px;
      border-radius: 9px;
      background: linear-gradient(135deg, #2a4a6c, #1a3a5c);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 34px;
      border: 2px solid rgba(255, 255, 255, 0.15);
    }

    .label { font-size: 10px; color: #64B5D9; }
    .value { font-size: 13px; font-weight: 700; }

    .mrz {
      font-family: monospace;
      font-size: 8px;
      color: rgba(255, 255, 255, 0.25);
      letter-spacing: 2px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding-top: 9px;
      margin-top: 12px;
      word-break: break-all;
      direction: ltr;
    }

    .qr-section {
      flex: 1;
      min-width: 230px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .qr-title { font-size: 17px; font-weight: 800; margin-bottom: 6px; }

    .qr-img {
      width: 150px;
      height: 150px;
      background: white;
      border-radius: 12px;
      padding: 9px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 100px;
    }

    .qr-timer { margin-top: 10px; font-size: 12px; color: #A8D4E8; }
    .qr-timer strong { font-family: monospace; color: white; }

    .btn-refresh {
      background: rgba(255, 255, 255, 0.12);
      color: white;
      border: none;
      padding: 10px 24px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 700;
      margin-top: 12px;
      transition: all 0.2s;
    }

    .btn-refresh:hover { background: rgba(255, 255, 255, 0.22); }

    .tabs {
      display: flex;
      gap: 4px;
      background: #F3F4F6;
      border-radius: 10px;
      padding: 4px;
      width: fit-content;
      margin-bottom: 18px;
    }

    .tab {
      padding: 8px 18px;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      color: #6B7280;
      border: none;
      background: none;
      transition: all 0.2s;
    }

    .tab.active {
      background: white;
      color: #111827;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    .card {
      background: white;
      border: 1.5px solid #E5E7EB;
      border-radius: 14px;
      padding: 20px;
      margin-bottom: 18px;
    }

    .info-row {
      display: flex;
      justify-content: space-between;
      padding: 10px 0;
      border-bottom: 1px solid #F3F4F6;
      font-size: 13.5px;
    }

    .info-row:last-child { border-bottom: none; }

    .key { color: #6B7280; }
    .val { font-weight: 700; }
    .mono { font-family: monospace; direction: ltr; }

    .empty-state {
      text-align: center;
      padding: 56px 20px;
      color: #9CA3AF;
    }

    .empty-state .icon { font-size: 52px; display: block; margin-bottom: 14px; opacity: 0.4; }
    .empty-state .title { font-size: 16px; font-weight: 800; color: #111827; margin-bottom: 6px; }
    .empty-state .desc { font-size: 13px; margin-bottom: 16px; }

    .btn-action {
      background: #C0392B;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 700;
    }

    .btn-action:hover { background: #962d22; }
  `]
})
export class WalletPageComponent {
  readonly stateService = inject(StateService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  
  readonly currentState = this.stateService.currentState;
  readonly qrTimer = this.stateService.qrTimer;

  protected activeTab = signal('passport');

  readonly tabs = [
    { id: 'passport', label: '🛂 Passport Data' },
    { id: 'qr', label: '🔲 QR Details' },
    { id: 'verification', label: '🔐 Verification' }
  ];

  constructor() {
    if (!this.isBrowser) {
      return;
    }

    const savedTab = sessionStorage.getItem('walletTab');
    if (savedTab) {
      this.activeTab.set(savedTab);
    }
  }

  formatTime(seconds: number): string {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  setActiveTab(tabId: string): void {
    this.activeTab.set(tabId);
    if (this.isBrowser) {
      sessionStorage.setItem('walletTab', tabId);
    }
  }

  refreshQR(): void {
    this.stateService.qrTimer.set(180);
  }

  goToRequests(): void {
    if (!this.isBrowser) {
      return;
    }

    sessionStorage.setItem('activePage', 'requests');
    window.dispatchEvent(new CustomEvent('app:set-page', { detail: 'requests' }));
  }

  getEmptyIcon(): string {
    const icons: Record<string, string> = {
      ZERO: '☁️', DRAFT: '✏️', SUBMITTED: '⏳', REJECTED: '✖️'
    };
    return icons[this.currentState()] || '❓';
  }

  getEmptyTitle(): string {
    const titles: Record<string, string> = {
      ZERO: 'No Digital Passport Yet',
      DRAFT: 'Passport Not Submitted',
      SUBMITTED: 'Passport Under Review',
      REJECTED: 'Passport Was Rejected'
    };
    return titles[this.currentState()] || 'Passport Not Available';
  }

  getEmptyDesc(): string {
    const descs: Record<string, string> = {
      ZERO: 'Upload your documents and submit an application to get your digital passport.',
      DRAFT: 'Complete your application and submit it to start the review process.',
      SUBMITTED: 'Your application is being reviewed. Your passport will be available after approval.',
      REJECTED: 'Please review the rejection reason and resubmit with corrected documents.'
    };
    return descs[this.currentState()] || '';
  }
}
