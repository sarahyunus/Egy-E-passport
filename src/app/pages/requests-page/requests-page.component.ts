import { Component, PLATFORM_ID, computed, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { StateService } from '../../core/services/state.service';

@Component({
  selector: 'app-requests-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-header">
      <div class="welcome-t">📋 My Applications</div>
      <div class="welcome-s">Track all your digital passport application requests</div>
    </div>

    <div *ngIf="stateData().app; else noRequests" class="req-card" [class]="'st-' + getStatus()">
      <div class="req-top">
        <div>
          <div class="req-id mono">Application: {{ stateData().app?.ref }}</div>
          <div class="req-t">Digital Passport Request</div>
          <div class="req-date">{{ stateData().app?.date }} • UUID: {{ (stateData().app?.id | slice:0:13) }}...</div>
        </div>
        <span class="badge" [class]="'bg-' + getStatus()">{{ getStatusLabel() }}</span>
      </div>

      <div class="timeline">
        <div *ngFor="let step of getTimeline()" class="tl-step" [class]="step.status">
          <div *ngIf="step.showLine" class="tl-bar"></div>
          <div class="tl-dot">{{ step.icon }}</div>
          <span class="tl-lbl">{{ step.label }}</span>
        </div>
      </div>

      <div *ngIf="stateData().app?.reason" class="rej-box">
        <strong>Rejection Reason</strong>
        <p>{{ stateData().app?.reason }}</p>
      </div>

      <div class="req-actions">
        <button class="btn-outline">👁️ View Details</button>
        <button *ngIf="currentState() === 'REJECTED'" class="btn-red" (click)="resubmit()">
          🔄 Resubmit Application
        </button>
        <button *ngIf="currentState() === 'APPROVED'" class="btn-success" (click)="viewWallet()">
          🪪 View Digital ID
        </button>
      </div>
    </div>

    <ng-template #noRequests>
      <div class="card empty-state">
        <div class="icon">📭</div>
        <div class="title">No Applications Yet</div>
        <div class="desc">You haven't submitted any digital passport application.</div>
        <button class="btn-create" (click)="createApplication()">
          ➕ Create New Application
        </button>
      </div>
    </ng-template>
  `,
  styles: [`
    .page-header { margin-bottom: 24px; }
    .welcome-t { font-size: 26px; font-weight: 800; margin-bottom: 4px; }
    .welcome-s { font-size: 13.5px; color: #6B7280; }

    .req-card {
      background: white;
      border: 1.5px solid #E5E7EB;
      border-radius: 14px;
      padding: 18px 20px;
      margin-bottom: 14px;
      border-right: 4px solid #E5E7EB;
    }

    .req-card.st-pending { border-right-color: #D97706; }
    .req-card.st-approved { border-right-color: #16A34A; }
    .req-card.st-rejected { border-right-color: #DC2626; }

    .req-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 12px;
      flex-wrap: wrap;
      gap: 8px;
    }

    .req-id { font-family: monospace; font-size: 12px; color: #6B7280; direction: ltr; }
    .req-t { font-size: 15px; font-weight: 800; margin: 3px 0; }
    .req-date { font-size: 12px; color: #9CA3AF; }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 11.5px;
      font-weight: 700;
    }

    .bg-pending { background: #FEF3C7; color: #92400E; }
    .bg-approved { background: #DCFCE7; color: #166534; }
    .bg-rejected { background: #FEE2E2; color: #991B1B; }

    .timeline {
      display: flex;
      align-items: center;
      gap: 0;
      margin-top: 14px;
    }

    .tl-step {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      flex: 1;
      position: relative;
    }

    .tl-dot {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      background: #F3F4F6;
      color: #9CA3AF;
      z-index: 1;
    }

    .tl-step.d .tl-dot { background: #16A34A; color: white; }
    .tl-step.c .tl-dot { background: #D97706; color: white; }
    .tl-step.f .tl-dot { background: #DC2626; color: white; }

    .tl-lbl { font-size: 10.5px; color: #6B7280; font-weight: 600; }

    .tl-bar {
      position: absolute;
      top: 15px;
      right: 50%;
      width: 100%;
      height: 3px;
      background: #E5E7EB;
      z-index: 0;
    }

    .tl-step.d .tl-bar { background: #16A34A; }

    .rej-box {
      background: #FEE2E2;
      border: 1.5px solid #FECACA;
      border-radius: 12px;
      padding: 16px 20px;
      margin: 14px 0;
    }

    .rej-box strong { color: #DC2626; display: block; margin-bottom: 4px; }
    .rej-box p { font-size: 13px; color: #991B1B; line-height: 1.7; margin: 0; }

    .req-actions {
      display: flex;
      gap: 8px;
      margin-top: 16px;
    }

    .btn-outline {
      flex: 1;
      padding: 8px 12px;
      border: 1.5px solid #E5E7EB;
      border-radius: 8px;
      background: white;
      color: #111827;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }

    .btn-outline:hover { border-color: #C0392B; color: #C0392B; background: #FDECEA; }

    .btn-red {
      flex: 1;
      padding: 8px 12px;
      border: none;
      border-radius: 8px;
      background: #C0392B;
      color: white;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }

    .btn-red:hover { background: #962d22; }

    .btn-success {
      flex: 1;
      padding: 8px 12px;
      border: none;
      border-radius: 8px;
      background: #16A34A;
      color: white;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }

    .btn-success:hover { background: #15803D; }

    .card {
      background: white;
      border: 1.5px solid #E5E7EB;
      border-radius: 14px;
      padding: 20px;
    }

    .empty-state {
      text-align: center;
      padding: 56px 20px;
      color: #9CA3AF;
    }

    .empty-state .icon { font-size: 52px; display: block; margin-bottom: 14px; opacity: 0.4; }
    .empty-state .title { font-size: 16px; font-weight: 800; color: #111827; margin-bottom: 6px; }
    .empty-state .desc { font-size: 13px; margin-bottom: 16px; }

    .btn-create {
      background: #C0392B;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 700;
    }

    .btn-create:hover { background: #962d22; }

    .mono { font-family: monospace; direction: ltr; }
  `]
})
export class RequestsPageComponent {
  readonly stateService = inject(StateService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  
  readonly currentState = this.stateService.currentState;
  readonly stateData = computed(() => this.stateService.getStateData());

  getStatus(): string {
    const app = this.stateData().app;
    if (!app) return 'none';
    if (app.status === 'APPROVED') return 'approved';
    if (app.status === 'REJECTED') return 'rejected';
    return 'pending';
  }

  getStatusLabel(): string {
    const app = this.stateData().app;
    if (!app) return '';
    const labels: Record<string, string> = {
      ZERO: 'New', DRAFT: 'Draft', SUBMITTED: 'Pending', APPROVED: 'Approved', REJECTED: 'Rejected'
    };
    return labels[app.status] || '';
  }

  getTimeline() {
    const app = this.stateData().app;
    if (!app) return [];

    const labels = ['Received', 'Reviewed', 'Approved', 'Issued'];
    const icons = ['📨', '🔍', '✅', '🎫'];

    return labels.map((l, i) => {
      const status = app.steps[i] === 1 ? 'd' : app.steps[i] === 2 ? 'c' : app.steps[i] === 3 ? 'f' : '';
      return {
        label: l,
        icon: icons[i],
        status,
        showLine: i < 3
      };
    });
  }

  resubmit(): void {
    this.stateService.setState('DRAFT');
    alert('🔄 Application created for resubmission');
  }

  viewWallet(): void {
    if (!this.isBrowser) {
      return;
    }

    sessionStorage.setItem('activePage', 'wallet');
    window.dispatchEvent(new CustomEvent('app:set-page', { detail: 'wallet' }));
  }

  createApplication(): void {
    this.stateService.setState('DRAFT');
    alert('📝 New application created');
  }
}
