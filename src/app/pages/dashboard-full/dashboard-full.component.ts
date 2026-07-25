import { Component, PLATFORM_ID, computed, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { StateService } from '../../core/services/state.service';

@Component({
  selector: 'app-dashboard-full',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-header">
      <div class="welcome-t">Welcome, Ahmed Mohamed Ali 👋</div>
      <div class="welcome-s">Manage your digital identity for travel in one place</div>
    </div>

    <div *ngIf="stateData()">
      <!-- Status Tracker (if app exists) -->
      <div *ngIf="stateData().app" class="card">
        <div class="card-h">
          <h3>📋 Application Status</h3>
          <span class="ref">{{ stateData().app?.ref }}</span>
        </div>
        <div class="steps">
          <div *ngFor="let step of getSteps(); let i = index" class="step" [class]="step.status">
            <div class="step-ic">{{ step.icon }}</div>
            <div>
              <div class="step-l">{{ step.label }}</div>
              <div class="step-s">{{ step.desc }}</div>
            </div>
            <div *ngIf="i < 3" class="step-line" [class.done]="step.status === 'done'"></div>
          </div>
        </div>
      </div>

      <!-- Passport Card (State-reactive) -->
      <div [ngSwitch]="currentState()">
        <div *ngSwitchCase="'ZERO'" class="pp-hero empty">
          <div class="pp-empty">
            <div class="icon">☁️</div>
            <div class="title">Start Your Digital Journey</div>
            <div class="desc">No digital passport yet. Upload your documents to submit your first request.</div>
            <button class="btn btn-red" (click)="goToDocuments()">Upload Documents Now</button>
          </div>
        </div>

        <div *ngSwitchCase="'DRAFT'" class="pp-hero draft">
          <div class="pp-empty">
            <div class="icon">✏️</div>
            <div class="title">Your Application is Saved as Draft</div>
            <div class="desc">Complete uploading the required documents and then submit your application.</div>
            <button class="btn btn-red" (click)="goToDocuments()">Complete Document Upload</button>
          </div>
        </div>

        <div *ngSwitchCase="'SUBMITTED'" class="pp-hero submitted">
          <div class="pp-empty">
            <div class="icon">⏳</div>
            <div class="title">Your Application is Under Review</div>
            <div class="desc">Your data and documents are being verified. Your digital passport and QR code will be available after approval.<br>Application: <span class="mono">{{ stateData().app?.ref }}</span></div>
          </div>
        </div>

        <div *ngSwitchCase="'APPROVED'" class="pp-hero approved">
          <div class="badge approved">✅ Approved - Active</div>
          <div class="pp-head"><i class="icon">✓</i><div><strong>Digital Passport</strong><small>Digital Passport</small></div></div>
          <div class="pp-body">
            <div class="qr-box">
              <div class="qr-img">🔲</div>
              <div class="qr-timer">⏱️ Expires in <strong>{{ formatQRTime(qrTimer()) }}</strong></div>
            </div>
            <div class="pp-info">
              <div class="pp-name">Ahmed Mohamed Ali</div>
              <div class="pp-role">Egyptian Citizen</div>
              <div class="pp-det"><span class="pp-dl">Application ID</span><span class="mono">{{ stateData().app?.ref }}</span></div>
              <div class="pp-det"><span class="pp-dl">Passport #</span><span>A12345678</span></div>
              <div class="pp-det"><span class="pp-dl">Last Updated</span><span>May 20, 2025</span></div>
            </div>
          </div>
          <button class="btn btn-ghost" (click)="refreshQR()">🔄 Refresh QR Code</button>
        </div>

        <div *ngSwitchCase="'REJECTED'" class="pp-hero rejected">
          <div class="badge rejected">❌ Rejected</div>
          <div class="pp-empty">
            <div class="icon">✖️</div>
            <div class="title">Your Application Was Rejected</div>
            <div class="rej-reason">{{ stateData().app?.reason }}</div>
            <button class="btn btn-red" (click)="resubmit()">🔄 Resubmit Application</button>
          </div>
        </div>
      </div>

      <!-- Rejection Box -->
      <div *ngIf="currentState() === 'REJECTED'" class="rej-box">
        <strong>Reason for Rejection</strong>
        <p>{{ stateData().app?.reason }}</p>
      </div>

      <!-- Quick Actions -->
      <div class="card">
        <h3 class="sec-t">Quick Actions</h3>
        <div class="qa-grid">
          <div *ngIf="currentState() === 'APPROVED'" class="qa-c" (click)="goToPage('wallet')">
            <span class="icon">🔲</span><span>View QR Code</span>
          </div>
          <div *ngIf="currentState() === 'APPROVED'" class="qa-c" (click)="downloadPDF()">
            <span class="icon">📄</span><span>Download PDF</span>
          </div>
          <div *ngIf="currentState() === 'ZERO' || currentState() === 'DRAFT'" class="qa-c" (click)="goToDocuments()">
            <span class="icon">📤</span><span>Upload Documents</span>
          </div>
          <div class="qa-c" (click)="goToPage('notifications')">
            <span class="icon">🔔</span><span>Notifications ({{ unreadCount() }})</span>
          </div>
        </div>
      </div>

      <!-- Documents Preview -->
      <div class="card">
        <h3 class="sec-t">Uploaded Documents</h3>
        <div *ngIf="stateData().documents.length === 0" class="empty-docs">📭 No documents uploaded yet</div>
        <div *ngIf="stateData().documents.length > 0" class="doc-row">
          <div *ngFor="let doc of stateData().documents" class="doc-t">
            <div *ngIf="doc.status === 'ok'" class="chk">✓</div>
            <div *ngIf="doc.status === 'rej'" class="rej">✕</div>
            <div class="di">📄</div>
            <span class="dl">{{ doc.name }}</span>
          </div>
        </div>
      </div>

      <!-- Security Banner -->
      <div class="sec-banner">
        <span class="icon">🔒</span> Your data is fully protected and encrypted according to the highest government security standards
      </div>
    </div>
  `,
  styles: [`
    .page-header { margin-bottom: 24px; }
    .welcome-t { font-size: 26px; font-weight: 800; margin-bottom: 4px; }
    .welcome-s { font-size: 13.5px; color: #6B7280; margin-bottom: 22px; }

    .card {
      background: white;
      border: 1.5px solid #E5E7EB;
      border-radius: 14px;
      padding: 20px;
      margin-bottom: 18px;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
    }

    .card-h {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 1px solid #F3F4F6;
    }

    .card-h h3 { font-size: 15px; font-weight: 800; margin: 0; }
    .ref { font-size: 10.5px; color: #9CA3AF; font-family: monospace; direction: ltr; }

    .steps {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .step {
      display: flex;
      gap: 12px;
      padding: 9px 0;
      align-items: flex-start;
    }

    .step-ic {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      flex-shrink: 0;
      background: #F3F4F6;
      color: #9CA3AF;
    }

    .step.done .step-ic { background: #DCFCE7; color: #16A34A; }
    .step.cur .step-ic { background: #FEF3C7; color: #D97706; }

    .step-l { font-size: 13.5px; font-weight: 700; }
    .step.cur .step-l { color: #D97706; }
    .step-s { font-size: 11.5px; color: #9CA3AF; margin-top: 1px; }

    .step-line {
      width: 2px;
      height: 18px;
      background: #E5E7EB;
      margin-right: 17px;
    }

    .step-line.done { background: #16A34A; }

    /* Passport Cards */
    .pp-hero {
      background: linear-gradient(135deg, #1a2e45, #0D1B2A);
      border-radius: 16px;
      padding: 22px 24px;
      color: white;
      box-shadow: 0 10px 36px rgba(0, 0, 0, 0.22);
      position: relative;
      overflow: hidden;
      margin-bottom: 18px;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 14px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 700;
      margin-bottom: 12px;
    }

    .badge.approved { background: rgba(22, 163, 74, 0.2); border: 1px solid rgba(22, 163, 74, 0.4); color: #4ADE80; }
    .badge.rejected { background: rgba(220, 38, 38, 0.2); border: 1px solid rgba(220, 38, 38, 0.4); color: #FCA5A5; }

    .pp-head {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 16px;
    }

    .pp-head .icon { font-size: 22px; color: #4ADE80; }
    .pp-head strong { font-size: 15px; }
    .pp-head small { font-size: 11px; color: #64B5D9; }

    .pp-body {
      display: flex;
      gap: 22px;
      flex-wrap: wrap;
    }

    .qr-box {
      text-align: center;
    }

    .qr-img {
      width: 132px;
      height: 132px;
      background: white;
      border-radius: 12px;
      padding: 9px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 80px;
    }

    .qr-timer { margin-top: 8px; font-size: 12px; color: #A8D4E8; }

    .pp-info { flex: 1; min-width: 200px; }

    .pp-name { font-size: 21px; font-weight: 800; margin-bottom: 2px; }
    .pp-role { font-size: 12.5px; color: #7CB9D9; margin-bottom: 14px; }

    .pp-det { margin-bottom: 9px; }
    .pp-dl { font-size: 10px; color: #64B5D9; display: block; }
    .pp-dv { font-size: 13.5px; font-weight: 700; }

    .mono { font-family: monospace; color: #F87171; direction: ltr; }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border: none;
      border-radius: 10px;
      padding: 13px 22px;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
      font-family: inherit;
    }

    .btn-red { background: #C0392B; color: white; width: 100%; margin-top: 12px; }
    .btn-red:hover { background: #962d22; }

    .btn-ghost { background: rgba(255, 255, 255, 0.12); color: white; width: 100%; margin-top: 12px; }
    .btn-ghost:hover { background: rgba(255, 255, 255, 0.22); }

    .pp-empty {
      text-align: center;
      padding: 38px 20px;
      color: #7CB9D9;
    }

    .pp-empty .icon { font-size: 44px; display: block; margin-bottom: 12px; }
    .pp-empty .title { font-size: 16px; font-weight: 800; color: white; margin-bottom: 6px; }
    .pp-empty .desc { font-size: 13px; margin-bottom: 16px; }

    .rej-reason { background: rgba(220, 38, 38, 0.1); border: 1px solid rgba(220, 38, 38, 0.3); border-radius: 8px; padding: 12px; color: #FCA5A5; font-size: 13px; margin: 16px 0; }

    .rej-box { background: #FEE2E2; border: 1.5px solid #FECACA; border-radius: 12px; padding: 16px 20px; margin-bottom: 16px; }
    .rej-box strong { color: #DC2626; display: block; margin-bottom: 4px; font-size: 14px; }
    .rej-box p { font-size: 13px; color: #991B1B; line-height: 1.7; }

    .sec-t { font-size: 16px; font-weight: 800; margin: 0 0 12px 0; }

    .qa-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }

    .qa-c {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      padding: 16px 10px;
      border-radius: 12px;
      border: 1.5px solid #E5E7EB;
      background: white;
      cursor: pointer;
      transition: all 0.15s;
      text-align: center;
    }

    .qa-c:hover {
      border-color: #C0392B;
      color: #C0392B;
      background: #FDECEA;
      transform: translateY(-2px);
    }

    .qa-c .icon { font-size: 22px; }
    .qa-c span { font-size: 12.5px; font-weight: 700; }

    .empty-docs { color: #9CA3AF; font-size: 13px; padding: 16px; }

    .doc-row {
      display: flex;
      gap: 10px;
      overflow-x: auto;
      padding-bottom: 4px;
    }

    .doc-t {
      width: 104px;
      flex-shrink: 0;
      text-align: center;
      border-radius: 10px;
      border: 1.5px solid #E5E7EB;
      padding: 10px 8px;
      background: #F3F4F6;
      position: relative;
    }

    .doc-t .di {
      width: 78px;
      height: 56px;
      border-radius: 6px;
      background: linear-gradient(135deg, #0D1B2A, #1a3a5c);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #7CB9D9;
      font-size: 22px;
      margin: 0 auto 6px;
    }

    .doc-t .dl { font-size: 10.5px; font-weight: 700; line-height: 1.3; }

    .chk { position: absolute; top: 5px; left: 5px; color: #16A34A; font-size: 15px; background: white; border-radius: 50%; }
    .rej { position: absolute; top: 5px; left: 5px; color: #DC2626; font-size: 15px; background: white; border-radius: 50%; }

    .sec-banner {
      background: #DCFCE7;
      border: 1px solid #BBF7D0;
      border-radius: 10px;
      padding: 12px 18px;
      font-size: 13px;
      color: #15803D;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .sec-banner .icon { font-size: 16px; }
  `]
})
export class DashboardFullComponent {
  readonly stateService = inject(StateService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  
  readonly currentState = this.stateService.currentState;
  readonly qrTimer = this.stateService.qrTimer;
  readonly stateData = computed(() => this.stateService.getStateData());
  readonly unreadCount = computed(() => this.stateService.getUnreadCount());

  getSteps() {
    const app = this.stateData().app;
    if (!app) return [];
    
    const labels = [
      { label: 'Application Received', desc: 'May 20, 2025' },
      { label: 'Under Review', desc: 'Verifying your data and documents' },
      { label: 'Approved', desc: 'Will be notified when approved' },
      { label: 'Issued', desc: 'Ready to use' }
    ];

    return labels.map((l, i) => {
      const status = app.steps[i] === 1 ? 'done' : app.steps[i] === 2 ? 'cur' : '';
      const icons = ['📨', '🔍', '✅', '🎫'];
      return { ...l, status, icon: icons[i] };
    });
  }

  formatQRTime(seconds: number): string {
    const m = String(Math.floor(seconds / 60)).padStart(2, '0');
    const s = String(seconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  goToDocuments(): void {
    this.setActivePage('documents');
  }

  goToPage(page: string): void {
    this.setActivePage(page);
  }

  private setActivePage(page: string): void {
    if (!this.isBrowser) {
      return;
    }

    sessionStorage.setItem('activePage', page);
    window.dispatchEvent(new CustomEvent('app:set-page', { detail: page }));
  }

  downloadPDF(): void {
    alert('📄 Simulating: Downloading passport PDF...');
  }

  refreshQR(): void {
    this.stateService.qrTimer.set(180);
    alert('✅ QR Code refreshed successfully');
  }

  resubmit(): void {
    this.stateService.setState('DRAFT');
    alert('🔄 Application created for resubmission');
  }
}
