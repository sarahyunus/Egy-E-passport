import { Component, PLATFORM_ID, computed, inject, isDevMode, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { StateService, UserState } from '../../core/services/state.service';
import { DashboardFullComponent } from '../../pages/dashboard-full/dashboard-full.component';
import { WalletPageComponent } from '../../pages/wallet-page/wallet-page.component';
import { RequestsPageComponent } from '../../pages/requests-page/requests-page.component';
import { DocumentsPageComponent } from '../../pages/documents-page/documents-page.component';
import { NotificationsComponent } from '../../features/notifications/notifications.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    CommonModule,
    DashboardFullComponent,
    WalletPageComponent,
    RequestsPageComponent,
    DocumentsPageComponent,
    NotificationsComponent
  ],
  template: `
    <div class="shell">
      <!-- Topbar -->
      <div class="topbar">
        <div class="tb-brand">
          <div class="tb-logo">🦅</div>
          <div>
            <div class="tb-name"><span class="red">Egy</span> E-Passport</div>
            <div class="tb-sub">Digital Identity for Travel</div>
          </div>
        </div>
        <div class="tb-user">
          <div class="tb-av">أ</div>
          <div>
            <div class="tb-uname">Ahmed Mohamed Ali</div>
            <div class="tb-unid">ID: 12345678901234</div>
          </div>
        </div>
      </div>

      <div class="layout">
        <!-- Sidebar -->
        <nav class="sidebar">
          <div class="sb-sec">Menu</div>
          <div class="sb-item" [class.active]="activePage() === 'dashboard'" (click)="setActivePage('dashboard')">
            <i class="icon">🏠</i> Dashboard
          </div>
          <div class="sb-item" [class.active]="activePage() === 'wallet'" (click)="setActivePage('wallet')">
            <i class="icon">🪪</i> Digital ID
          </div>
          <div class="sb-item" [class.active]="activePage() === 'requests'" (click)="setActivePage('requests')">
            <i class="icon">📋</i> My Requests <span *ngIf="appBadge()" class="badge">1</span>
          </div>
          <div class="sb-item" [class.active]="activePage() === 'documents'" (click)="setActivePage('documents')">
            <i class="icon">📁</i> Documents
          </div>
          <div class="sb-item" [class.active]="activePage() === 'notifications'" (click)="setActivePage('notifications')">
            <i class="icon">🔔</i> Notifications <span *ngIf="unreadCount()" class="badge">{{ unreadCount() }}</span>
          </div>
          <div class="sb-sec">Account</div>
          <div class="sb-item" (click)="logout()">
            <i class="icon">🚪</i> Logout
          </div>
        </nav>

        <!-- Content -->
        <main class="content">
          <!-- State Switcher (Demo) -->
          <div class="state-switcher">
            <span class="ss-label">🧪 Demo — User State:</span>
            <button *ngFor="let state of states()" 
                    [class.active]="currentState() === state"
                    (click)="setState(state)"
                    class="ss-btn">
              {{ state }}
            </button>
          </div>

          <!-- Pages -->
          <app-dashboard-full *ngIf="activePage() === 'dashboard'"></app-dashboard-full>
          <app-wallet-page *ngIf="activePage() === 'wallet'"></app-wallet-page>
          <app-requests-page *ngIf="activePage() === 'requests'"></app-requests-page>
          <app-documents-page *ngIf="activePage() === 'documents'"></app-documents-page>
          <app-notifications *ngIf="activePage() === 'notifications'"></app-notifications>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .shell { display: flex; flex-direction: column; min-height: 100vh; background: #F7F8FA; }

    .topbar {
      background: white;
      border-bottom: 1px solid #E5E7EB;
      height: 62px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 22px;
      position: sticky;
      top: 0;
      z-index: 50;
    }

    .tb-brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .tb-logo {
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: linear-gradient(135deg, #B8860B, #DAA520);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
    }

    .tb-name {
      font-size: 16px;
      font-weight: 800;
    }

    .red { color: #C0392B; }

    .tb-sub {
      font-size: 10px;
      color: #9CA3AF;
    }

    .tb-user {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .tb-av {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: #0D1B2A;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
    }

    .tb-uname { font-size: 13px; font-weight: 700; }
    .tb-unid { font-size: 10.5px; color: #9CA3AF; }

    .layout {
      display: flex;
      flex: 1;
      min-height: calc(100vh - 62px);
    }

    .sidebar {
      width: 225px;
      background: white;
      border-right: 1px solid #E5E7EB;
      padding: 16px 0;
      flex-shrink: 0;
      overflow-y: auto;
      max-height: calc(100vh - 62px);
    }

    .sb-sec {
      font-size: 10px;
      font-weight: 700;
      color: #9CA3AF;
      letter-spacing: 1.5px;
      padding: 12px 20px 6px;
    }

    .sb-item {
      display: flex;
      align-items: center;
      gap: 11px;
      padding: 11px 20px;
      font-size: 13.5px;
      color: #6B7280;
      cursor: pointer;
      border-right: 3px solid transparent;
      transition: all 0.15s;
      font-weight: 600;
      position: relative;
    }

    .sb-item:hover {
      background: #F3F4F6;
      color: #111827;
    }

    .sb-item.active {
      background: #FDECEA;
      color: #C0392B;
      border-right-color: #C0392B;
    }

    .sb-item .icon { font-size: 17px; width: 20px; text-align: center; }

    .badge {
      margin-left: auto;
      background: #C0392B;
      color: white;
      border-radius: 10px;
      padding: 1px 8px;
      font-size: 10px;
      font-weight: 700;
    }

    .content {
      flex: 1;
      padding: 26px 30px;
      min-width: 0;
      overflow-y: auto;
    }

    .state-switcher {
      background: linear-gradient(135deg, #FEF3C7, #FDE68A);
      border: 1.5px solid #F59E0B;
      border-radius: 12px;
      padding: 12px 18px;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .ss-label { font-size: 12.5px; font-weight: 800; color: #92400E; }

    .ss-btn {
      padding: 6px 14px;
      border-radius: 20px;
      border: 1.5px solid #F59E0B;
      background: white;
      color: #92400E;
      font-size: 11.5px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.15s;
      font-family: inherit;
    }

    .ss-btn:hover, .ss-btn.active {
      background: #D97706;
      color: white;
      border-color: #D97706;
    }

    @media (max-width: 768px) {
      .sidebar { width: 160px; padding: 12px 0; }
      .sb-item { padding: 8px 12px; font-size: 12px; }
      .content { padding: 16px 20px; }
      .state-switcher { flex-direction: column; align-items: flex-start; }
      .ss-btn { font-size: 10px; padding: 5px 12px; }
    }
  `]
})
export class ShellComponent {
  protected readonly stateService = inject(StateService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  
  readonly currentState = this.stateService.currentState;
  readonly states = () => ['ZERO', 'DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED'] as UserState[];
  
  protected activePage = signal('dashboard');
  protected appBadge = computed(() => this.stateService.getStateData().app ? 1 : 0);
  protected unreadCount = computed(() => this.stateService.getUnreadCount());

  constructor() {
    if (!this.isBrowser) {
      return;
    }

    const savedPage = sessionStorage.getItem('activePage');
    if (savedPage) {
      this.activePage.set(savedPage);
    }

    window.addEventListener('app:set-page', (event: Event) => {
      const custom = event as CustomEvent<string>;
      if (typeof custom.detail === 'string' && custom.detail.length > 0) {
        this.setActivePage(custom.detail);
      }
    });
  }

  setState(state: UserState): void {
    this.stateService.setState(state);
  }

  setActivePage(page: string): void {
    this.activePage.set(page);
    if (this.isBrowser) {
      sessionStorage.setItem('activePage', page);
    }
  }

  logout(): void {
    if (!this.isBrowser) {
      if (isDevMode()) {
        console.warn('Logout ignored on server render');
      }
      return;
    }

    localStorage.removeItem('token');
    window.location.href = '/login';
  }
}
