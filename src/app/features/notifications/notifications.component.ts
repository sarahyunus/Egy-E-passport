import {
  ChangeDetectionStrategy,
  Component,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { StateService } from '../../core/services/state.service';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="notifications-container">
      <h1>Notifications</h1>
      <div class="notif-header">
        <p>Latest updates on your account and applications</p>
        <button *ngIf="getUnreadCount() > 0" (click)="markAllRead()" class="btn-mark-all">
          Mark all as read
        </button>
      </div>

      <div class="notif-list">
        <div *ngFor="let notif of getNotifications()" 
             [class.notif]="true" 
             [class.unread]="notif.unread">
          <div class="n-icon" [style.background]="notif.bg">{{ notif.icon }}</div>
          <div class="n-content">
            <div class="n-title">{{ notif.title }}</div>
            <div class="n-message">{{ notif.message }}</div>
          </div>
          <span class="n-time">{{ notif.time }}</span>
        </div>

        <div *ngIf="getNotifications().length === 0" class="empty-state">
          <p>No notifications</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .notifications-container {
      padding: 20px;
      max-width: 900px;
      margin: 0 auto;
    }

    h1 {
      font-size: 24px;
      margin-bottom: 8px;
      color: #0D1B2A;
    }

    .notif-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding-bottom: 12px;
      border-bottom: 1px solid #E5E7EB;
    }

    .notif-header p {
      color: #6B7280;
      font-size: 14px;
      margin: 0;
    }

    .btn-mark-all {
      background: #0D1B2A;
      color: white;
      border: none;
      padding: 8px 16px;
      border-radius: 6px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 600;
    }

    .btn-mark-all:hover {
      background: #1a2e45;
    }

    .notif-list {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .notif {
      background: white;
      border: 1.5px solid #E5E7EB;
      border-radius: 12px;
      padding: 14px 18px;
      display: flex;
      gap: 14px;
      align-items: flex-start;
    }

    .notif.unread {
      border-right: 4px solid #C0392B;
      background: #FFFDFB;
    }

    .n-icon {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      flex-shrink: 0;
    }

    .n-content {
      flex: 1;
    }

    .n-title {
      font-size: 13.5px;
      font-weight: 800;
      color: #111827;
      margin-bottom: 2px;
    }

    .n-message {
      font-size: 12.5px;
      color: #6B7280;
      line-height: 1.6;
    }

    .n-time {
      font-size: 11px;
      color: #9CA3AF;
      white-space: nowrap;
      margin-right: auto;
      padding-left: 12px;
    }

    .empty-state {
      text-align: center;
      padding: 40px 20px;
      color: #9CA3AF;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationsComponent {
  private readonly stateService = inject(StateService);

  getNotifications() {
    return this.stateService.getStateData().notifications;
  }

  getUnreadCount() {
    return this.stateService.getUnreadCount();
  }

  markAllRead(): void {
    const notifs = this.getNotifications();
    notifs.forEach(n => n.unread = false);
  }
}
