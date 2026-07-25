import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  IUserProfile,
  IUserState,
  UserStatusLevel,
  PassportStatus,
  QRCodeStatus,
} from '../models/user-status';

/**
 * UserStatusService
 * Manages user profile status and state throughout the application
 * - Tracks user registration progress (0-4 levels)
 * - Manages passport status (draft, approved, etc.)
 * - Manages QR code status
 * - Provides status-based UI logic (what to show based on status)
 */
@Injectable({
  providedIn: 'root',
})
export class UserStatusService {
  private http = inject(HttpClient);

  // Signals for reactive state management
  userProfile = signal<IUserProfile | null>(null);
  isAuthenticated = signal(false);
  isLoading = signal(false);
  error = signal<string | null>(null);

  // Computed signals based on status
  userStatusLevel = computed(() => this.userProfile()?.statusLevel ?? UserStatusLevel.ZERO);
  passportStatus = computed(() => this.userProfile()?.passportStatus ?? PassportStatus.NOT_CREATED);
  qrCodeStatus = computed(() => this.userProfile()?.qrCodeStatus ?? QRCodeStatus.NOT_GENERATED);

  // Computed checks for UI logic
  isZeroStatus = computed(() => this.userStatusLevel() === UserStatusLevel.ZERO);
  isProfileComplete = computed(
    () => this.userStatusLevel() >= UserStatusLevel.PROFILE_COMPLETE,
  );
  hasPassport = computed(
    () =>
      this.passportStatus() === PassportStatus.APPROVED ||
      this.passportStatus() === PassportStatus.DRAFT,
  );
  hasValidQRCode = computed(() => this.qrCodeStatus() === QRCodeStatus.GENERATED);
  shouldShowDocumentUpload = computed(
    () =>
      this.userStatusLevel() >= UserStatusLevel.PROFILE_COMPLETE &&
      this.userStatusLevel() < UserStatusLevel.APPROVED,
  );
  shouldShowPassport = computed(
    () =>
      this.userStatusLevel() >= UserStatusLevel.DOCUMENTS_SUBMITTED ||
      this.hasPassport(),
  );

  constructor() {
    // Log status changes for debugging
    effect(() => {
      console.log('User Status Changed:', {
        level: this.userStatusLevel(),
        passport: this.passportStatus(),
        qrCode: this.qrCodeStatus(),
      });
    });
  }

  /**
   * Get current user profile
   */
  getCurrentProfile(): Observable<IUserProfile> {
    this.isLoading.set(true);
    return new Observable((observer) => {
      this.http.get<IUserProfile>(`${environment.baseApiUrl}/api/user/profile`)
        .subscribe({
          next: (profile) => {
            this.userProfile.set(profile);
            this.isLoading.set(false);
            observer.next(profile);
            observer.complete();
          },
          error: (err) => {
            this.error.set(err.message);
            this.isLoading.set(false);
            observer.error(err);
          },
        });
    });
  }

  /**
   * Update user profile
   */
  updateProfile(data: Partial<IUserProfile>): Observable<IUserProfile> {
    return new Observable((observer) => {
      this.http.put<IUserProfile>(
        `${environment.baseApiUrl}/api/user/profile`,
        data,
      )
        .subscribe({
          next: (profile) => {
            this.userProfile.set(profile);
            observer.next(profile);
            observer.complete();
          },
          error: (err) => {
            this.error.set(err.message);
            observer.error(err);
          },
        });
    });
  }

  /**
   * Update user status level
   */
  updateStatusLevel(level: UserStatusLevel): Observable<IUserProfile> {
    const current = this.userProfile();
    if (!current) throw new Error('No user profile found');

    return this.updateProfile({ statusLevel: level } as Partial<IUserProfile>);
  }

  /**
   * Update passport status
   */
  updatePassportStatus(status: PassportStatus): void {
    const current = this.userProfile();
    if (current) {
      this.userProfile.set({ ...current, passportStatus: status });
    }
  }

  /**
   * Update QR code status
   */
  updateQRCodeStatus(status: QRCodeStatus): void {
    const current = this.userProfile();
    if (current) {
      this.userProfile.set({ ...current, qrCodeStatus: status });
    }
  }

  /**
   * Check if user can upload documents
   */
  canUploadDocuments(): boolean {
    return this.shouldShowDocumentUpload();
  }

  /**
   * Check if user has completed profile
   */
  hasCompletedProfile(): boolean {
    return this.isProfileComplete();
  }

  /**
   * Get user status description for UI
   */
  getStatusDescription(): string {
    const level = this.userStatusLevel();
    switch (level) {
      case UserStatusLevel.ZERO:
        return 'Complete your profile to get started';
      case UserStatusLevel.PROFILE_INCOMPLETE:
        return 'Continue completing your profile';
      case UserStatusLevel.PROFILE_COMPLETE:
        return 'Upload required documents';
      case UserStatusLevel.DOCUMENTS_SUBMITTED:
        return 'Your documents are under review';
      case UserStatusLevel.APPROVED:
        return 'Your passport has been approved!';
      default:
        return '';
    }
  }

  /**
   * Set user as authenticated (after login/registration)
   */
  setAuthenticated(profile: IUserProfile): void {
    this.userProfile.set(profile);
    this.isAuthenticated.set(true);
    this.error.set(null);
  }

  /**
   * Logout user
   */
  logout(): void {
    this.userProfile.set(null);
    this.isAuthenticated.set(false);
  }
}
