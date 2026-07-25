// User Registration/Profile Status Levels
export enum UserStatusLevel {
  ZERO = 0,              // Just registered, no profile completed
  PROFILE_INCOMPLETE = 1, // Registration started, profile partially filled
  PROFILE_COMPLETE = 2,  // Profile completed, awaiting documents
  DOCUMENTS_SUBMITTED = 3, // All documents submitted, awaiting review
  APPROVED = 4,          // Approved, passport issued
}

// Passport Status
export enum PassportStatus {
  NOT_CREATED = 'not_created',
  DRAFT = 'draft',
  PENDING_REVIEW = 'pending_review',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  EXPIRED = 'expired',
  REVOKED = 'revoked',
}

// Document Status
export enum DocumentStatus {
  PENDING = 'pending',
  SUBMITTED = 'submitted',
  UNDER_REVIEW = 'under_review',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  RESUBMIT_REQUIRED = 'resubmit_required',
}

// QR Code Status
export enum QRCodeStatus {
  NOT_GENERATED = 'not_generated',
  GENERATED = 'generated',
  EXPIRED = 'expired',
  REVOKED = 'revoked',
}

// Notification Types
export enum NotificationType {
  WELCOME = 'welcome',
  PROFILE_COMPLETE = 'profile_complete',
  DOCUMENT_UPLOADED = 'document_uploaded',
  DOCUMENT_APPROVED = 'document_approved',
  DOCUMENT_REJECTED = 'document_rejected',
  DOCUMENT_UNDER_REVIEW = 'document_under_review',
  PASSPORT_GENERATED = 'passport_generated',
  PASSPORT_APPROVED = 'passport_approved',
  PASSPORT_REJECTED = 'passport_rejected',
  QR_GENERATED = 'qr_generated',
  QR_EXPIRED = 'qr_expired',
}

// Application Status for Visa/Passport Applications
export enum ApplicationStatus {
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
  UNDER_REVIEW = 'under_review',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

// User Models
export interface IUserProfile {
  id: string;
  email: string;
  name: string;
  nationalId: string;
  phone: string;
  dateOfBirth: Date;
  nationality: string;
  governorate: string;
  address: string;
  profilePhotoUrl?: string;
  statusLevel: UserStatusLevel;
  passportStatus: PassportStatus;
  qrCodeStatus: QRCodeStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserState {
  profile: IUserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  statusLevel: UserStatusLevel;
}

export interface IRegistrationStep {
  step: number;
  title: string;
  description: string;
  fields: string[];
  completed: boolean;
}

export interface IRegistrationData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    dateOfBirth: Date;
    nationality: string;
  };
  documentInfo: {
    nationalId: string;
    governorate: string;
    address: string;
  };
  addressInfo: {
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
  confirmationInfo: {
    agreeToTerms: boolean;
    confirmEmail: boolean;
  };
}

export interface IPassport {
  id: string;
  userId: string;
  number: string;
  issuedDate: Date;
  expiryDate: Date;
  status: PassportStatus;
  name: string;
  nationalId: string;
  qrCode?: string;
  pdfUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IQRCode {
  id: string;
  passportId: string;
  code: string;
  imageUrl: string;
  generatedAt: Date;
  expiryDate: Date;
  status: QRCodeStatus;
}

export interface INotification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  relatedId?: string;
}

export interface IApplication {
  id: string;
  userId: string;
  status: ApplicationStatus;
  type: 'passport' | 'visa' | 'renewal';
  progress: number;
  documents: IApplicationDocument[];
  createdAt: Date;
  updatedAt: Date;
  submittedAt?: Date;
}

export interface IApplicationDocument {
  id: string;
  applicationId: string;
  type: string;
  fileName: string;
  status: DocumentStatus;
  uploadedAt: Date;
  reviewedAt?: Date;
  rejectionReason?: string;
}
