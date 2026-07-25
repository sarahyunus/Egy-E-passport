import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type UserState = 'ZERO' | 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'REJECTED';

export interface Application {
  id: string;
  ref: string;
  status: UserState;
  date: string;
  steps: number[];
  reason?: string;
}

export interface Document {
  name: string;
  status: 'pending' | 'review' | 'ok' | 'rej';
}

export interface Notification {
  type: string;
  icon: string;
  bg: string;
  title: string;
  message: string;
  time: string;
  unread: boolean;
}

export interface StateData {
  app: Application | null;
  notifications: Notification[];
  documents: Document[];
}

@Injectable({
  providedIn: 'root'
})
export class StateService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly currentState = signal<UserState>('ZERO');
  readonly qrTimer = signal(180); // 3 minutes in seconds

  readonly stateData = {
    ZERO: {
      app: null,
      notifications: [
        {
          type: 'WELCOME',
          icon: '👋',
          bg: 'var(--blue-lt)',
          title: 'Welcome to Egy E-Passport!',
          message: 'Your account has been created successfully. Start by uploading your documents to submit your digital passport request.',
          time: 'now',
          unread: true
        }
      ],
      documents: []
    },
    DRAFT: {
      app: {
        id: 'a3f8c2e1-7b4d-4f2a-9c1e-8d5b6a3f2e1c',
        ref: 'EP-2025-0005847',
        status: 'DRAFT',
        date: 'May 20, 2025',
        steps: [1, 0, 0, 0],
        reason: undefined
      },
      notifications: [
        {
          type: 'PROFILE',
          icon: '✅',
          bg: 'var(--green-lt)',
          title: 'Profile Complete',
          message: 'Your personal information has been saved successfully. Continue uploading documents to submit your application.',
          time: '1 hour ago',
          unread: true
        },
        {
          type: 'WELCOME',
          icon: '👋',
          bg: 'var(--blue-lt)',
          title: 'Welcome to Egy E-Passport!',
          message: 'Your account has been created successfully.',
          time: '1 day ago',
          unread: false
        }
      ],
      documents: [
        { name: 'Profile Photo', status: 'pending' },
        { name: 'ID Front', status: 'pending' }
      ]
    },
    SUBMITTED: {
      app: {
        id: 'a3f8c2e1-7b4d-4f2a-9c1e-8d5b6a3f2e1c',
        ref: 'EP-2025-0005847',
        status: 'SUBMITTED',
        date: 'May 20, 2025',
        steps: [1, 2, 0, 0],
        reason: undefined
      },
      notifications: [
        {
          type: 'DOC_REVIEW',
          icon: '🔍',
          bg: 'var(--amber-lt)',
          title: 'Documents Under Review',
          message: 'Your documents are being reviewed. You will be notified once the review is complete.',
          time: '10 minutes ago',
          unread: true
        },
        {
          type: 'SUBMITTED',
          icon: '📨',
          bg: 'var(--blue-lt)',
          title: 'Application Received',
          message: 'Application EP-2025-0005847 has been submitted successfully.',
          time: '1 hour ago',
          unread: true
        },
        {
          type: 'PROFILE',
          icon: '✅',
          bg: 'var(--green-lt)',
          title: 'Profile Complete',
          message: 'Your personal information has been saved successfully.',
          time: '2 days ago',
          unread: false
        }
      ],
      documents: [
        { name: 'Profile Photo', status: 'review' },
        { name: 'ID Front', status: 'review' },
        { name: 'ID Back', status: 'review' },
        { name: 'Birth Certificate', status: 'review' }
      ]
    },
    APPROVED: {
      app: {
        id: 'a3f8c2e1-7b4d-4f2a-9c1e-8d5b6a3f2e1c',
        ref: 'EP-2025-0004123',
        status: 'APPROVED',
        date: 'May 15, 2025',
        steps: [1, 1, 1, 1],
        reason: undefined
      },
      notifications: [
        {
          type: 'APPROVED',
          icon: '🎉',
          bg: 'var(--green-lt)',
          title: 'Passport Approved!',
          message: 'Congratulations! Your digital passport is now ready. You can view the QR code and download the PDF.',
          time: '5 minutes ago',
          unread: true
        },
        {
          type: 'QR',
          icon: '🔲',
          bg: 'var(--blue-lt)',
          title: 'QR Code Generated',
          message: 'Your dynamic QR code is now active and refreshes automatically every 3 minutes.',
          time: '5 minutes ago',
          unread: true
        },
        {
          type: 'DOC_APPR',
          icon: '✅',
          bg: 'var(--green-lt)',
          title: 'Documents Approved',
          message: 'All documents (4/4) have been verified successfully.',
          time: '1 hour ago',
          unread: true
        },
        {
          type: 'DOC_REVIEW',
          icon: '🔍',
          bg: 'var(--amber-lt)',
          title: 'Documents Under Review',
          message: 'Your documents are being reviewed.',
          time: '3 days ago',
          unread: false
        }
      ],
      documents: [
        { name: 'Profile Photo', status: 'ok' },
        { name: 'ID Front', status: 'ok' },
        { name: 'ID Back', status: 'ok' },
        { name: 'Birth Certificate', status: 'ok' }
      ]
    },
    REJECTED: {
      app: {
        id: 'b7e2d4c9-1a3f-4e8b-a2d5-9c8e7f6b5a4d',
        ref: 'EP-2025-0001456',
        status: 'REJECTED',
        date: 'April 28, 2025',
        steps: [1, 1, 3, 0],
        reason: 'Profile photo is not clear. Please retake the photo according to official standards and resubmit.'
      },
      notifications: [
        {
          type: 'DOC_REJ',
          icon: '❌',
          bg: 'var(--redx-lt)',
          title: 'Document Rejected — Profile Photo',
          message: 'Reason: Profile photo is not clear. Please upload a high-quality photo and resubmit.',
          time: '2 hours ago',
          unread: true
        },
        {
          type: 'DOC_REVIEW',
          icon: '🔍',
          bg: 'var(--amber-lt)',
          title: 'Documents Under Review',
          message: 'Your documents are being reviewed.',
          time: '3 days ago',
          unread: false
        }
      ],
      documents: [
        { name: 'Profile Photo', status: 'rej' },
        { name: 'ID Front', status: 'ok' },
        { name: 'ID Back', status: 'ok' },
        { name: 'Birth Certificate', status: 'ok' }
      ]
    }
  } as Record<UserState, StateData>;

  constructor() {
    if (this.isBrowser) {
      this.startQRTimer();
    }
  }

  setState(state: UserState): void {
    this.currentState.set(state);
    this.qrTimer.set(180); // Reset timer on state change
  }

  getStateData(): StateData {
    return this.stateData[this.currentState()];
  }

  private startQRTimer(): void {
    setInterval(() => {
      if (this.currentState() === 'APPROVED') {
        const current = this.qrTimer();
        if (current > 0) {
          this.qrTimer.set(current - 1);
        } else {
          this.qrTimer.set(180); // Reset to 3 minutes
        }
      }
    }, 1000);
  }

  getUnreadCount(): number {
    return this.getStateData().notifications.filter(n => n.unread).length;
  }
}
