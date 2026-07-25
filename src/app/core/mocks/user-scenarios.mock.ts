import {
  IUserProfile,
  INotification,
  IPassport,
  IQRCode,
  IApplication,
  IApplicationDocument,
  UserStatusLevel,
  PassportStatus,
  QRCodeStatus,
  DocumentStatus,
  ApplicationStatus,
  NotificationType,
} from '../models/user-status';

/**
 * MOCK DATA FOR TESTING
 * Different user scenarios to test all application flows
 */

// ============================================================================
// SCENARIO 1: ZERO STATUS (Just Registered, No Profile Data)
// ============================================================================
export const MOCK_USER_ZERO_STATUS: IUserProfile = {
  id: 'user-001-uuid',
  email: 'ahmed.zero@example.com',
  name: 'أحمد محمد علي',
  nationalId: '30001011234567',
  phone: '+201001234567',
  dateOfBirth: new Date('1990-01-15'),
  nationality: 'Egyptian',
  governorate: '',
  address: '',
  statusLevel: UserStatusLevel.ZERO,
  passportStatus: PassportStatus.NOT_CREATED,
  qrCodeStatus: QRCodeStatus.NOT_GENERATED,
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-01'),
};

export const MOCK_NOTIFICATIONS_ZERO_STATUS: INotification[] = [
  {
    id: 'notif-001',
    userId: 'user-001-uuid',
    type: NotificationType.WELCOME,
    title: 'أهلاً وسهلاً',
    message: 'مرحباً بك في تطبيق جواز السفر المصري الرقمي',
    read: false,
    createdAt: new Date('2024-01-01T10:00:00'),
  },
];

// ============================================================================
// SCENARIO 2: PROFILE INCOMPLETE (User Started Registration)
// ============================================================================
export const MOCK_USER_PROFILE_INCOMPLETE: IUserProfile = {
  id: 'user-002-uuid',
  email: 'fatima.incomplete@example.com',
  name: 'فاطمة أحمد محمود',
  nationalId: '30002011234567',
  phone: '+201001234568',
  dateOfBirth: new Date('1992-03-20'),
  nationality: 'Egyptian',
  governorate: 'Cairo',
  address: '',
  statusLevel: UserStatusLevel.PROFILE_INCOMPLETE,
  passportStatus: PassportStatus.NOT_CREATED,
  qrCodeStatus: QRCodeStatus.NOT_GENERATED,
  createdAt: new Date('2024-01-02'),
  updatedAt: new Date('2024-01-05'),
};

// ============================================================================
// SCENARIO 3: PROFILE COMPLETE (Ready for Document Upload)
// ============================================================================
export const MOCK_USER_PROFILE_COMPLETE: IUserProfile = {
  id: 'user-003-uuid',
  email: 'mohammed.complete@example.com',
  name: 'محمد حسن السيد',
  nationalId: '30003011234567',
  phone: '+201001234569',
  dateOfBirth: new Date('1988-06-10'),
  nationality: 'Egyptian',
  governorate: 'Cairo',
  address: '123 Street, Downtown Cairo',
  statusLevel: UserStatusLevel.PROFILE_COMPLETE,
  passportStatus: PassportStatus.NOT_CREATED,
  qrCodeStatus: QRCodeStatus.NOT_GENERATED,
  createdAt: new Date('2024-01-02'),
  updatedAt: new Date('2024-01-10'),
};

export const MOCK_APPLICATIONS_DRAFT: IApplication[] = [
  {
    id: 'app-001-uuid',
    userId: 'user-003-uuid',
    status: ApplicationStatus.DRAFT,
    type: 'passport',
    progress: 50,
    documents: [
      {
        id: 'doc-001-uuid',
        applicationId: 'app-001-uuid',
        type: 'national_id',
        fileName: 'national_id.pdf',
        status: DocumentStatus.SUBMITTED,
        uploadedAt: new Date('2024-01-10'),
      },
    ],
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
];

// ============================================================================
// SCENARIO 4: DOCUMENTS SUBMITTED (Awaiting Review)
// ============================================================================
export const MOCK_USER_DOCUMENTS_SUBMITTED: IUserProfile = {
  id: 'user-004-uuid',
  email: 'sara.submitted@example.com',
  name: 'سارة علي محمد',
  nationalId: '30004011234567',
  phone: '+201001234570',
  dateOfBirth: new Date('1995-08-22'),
  nationality: 'Egyptian',
  governorate: 'Giza',
  address: '456 Street, Giza',
  statusLevel: UserStatusLevel.DOCUMENTS_SUBMITTED,
  passportStatus: PassportStatus.PENDING_REVIEW,
  qrCodeStatus: QRCodeStatus.NOT_GENERATED,
  createdAt: new Date('2024-01-02'),
  updatedAt: new Date('2024-01-15'),
};

export const MOCK_APPLICATIONS_SUBMITTED: IApplication[] = [
  {
    id: 'app-002-uuid',
    userId: 'user-004-uuid',
    status: ApplicationStatus.SUBMITTED,
    type: 'passport',
    progress: 100,
    documents: [
      {
        id: 'doc-002-uuid',
        applicationId: 'app-002-uuid',
        type: 'national_id',
        fileName: 'national_id.pdf',
        status: DocumentStatus.UNDER_REVIEW,
        uploadedAt: new Date('2024-01-15'),
      },
      {
        id: 'doc-003-uuid',
        applicationId: 'app-002-uuid',
        type: 'birth_certificate',
        fileName: 'birth_certificate.pdf',
        status: DocumentStatus.UNDER_REVIEW,
        uploadedAt: new Date('2024-01-15'),
      },
    ],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    submittedAt: new Date('2024-01-15'),
  },
];

export const MOCK_NOTIFICATIONS_DOCUMENTS_SUBMITTED: INotification[] = [
  {
    id: 'notif-002',
    userId: 'user-004-uuid',
    type: NotificationType.DOCUMENT_UNDER_REVIEW,
    title: 'جاري مراجعة المستندات',
    message: 'تم استقبال مستنداتك وجاري مراجعتها',
    read: false,
    createdAt: new Date('2024-01-15T14:00:00'),
    relatedId: 'app-002-uuid',
  },
];

// ============================================================================
// SCENARIO 5: APPROVED (Passport Issued, Has QR Code)
// ============================================================================
export const MOCK_USER_APPROVED: IUserProfile = {
  id: 'user-005-uuid',
  email: 'noor.approved@example.com',
  name: 'نور حسن يوسف',
  nationalId: '30005011234567',
  phone: '+201001234571',
  dateOfBirth: new Date('1993-11-30'),
  nationality: 'Egyptian',
  governorate: 'Alexandria',
  address: '789 Street, Alexandria',
  profilePhotoUrl: 'https://example.com/photos/noor.jpg',
  statusLevel: UserStatusLevel.APPROVED,
  passportStatus: PassportStatus.APPROVED,
  qrCodeStatus: QRCodeStatus.GENERATED,
  createdAt: new Date('2024-01-02'),
  updatedAt: new Date('2024-01-25'),
};

export const MOCK_PASSPORT_APPROVED: IPassport = {
  id: 'passport-005-uuid',
  userId: 'user-005-uuid',
  number: 'EP-2025-0058247',
  issuedDate: new Date('2024-01-20'),
  expiryDate: new Date('2034-01-20'),
  status: PassportStatus.APPROVED,
  name: 'نور حسن يوسف',
  nationalId: '30005011234567',
  qrCode: 'EP-2025-0058247-QR-CODE',
  pdfUrl: 'https://example.com/passports/EP-2025-0058247.pdf',
  createdAt: new Date('2024-01-20'),
  updatedAt: new Date('2024-01-20'),
};

export const MOCK_QR_CODE: IQRCode = {
  id: 'qr-005-uuid',
  passportId: 'passport-005-uuid',
  code: 'EP-2025-0058247-QR-CODE-DATA',
  imageUrl:
    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMQAAADECAYAAAD8a+5rAAAA...',
  generatedAt: new Date('2024-01-20T10:00:00'),
  expiryDate: new Date('2024-02-20T10:00:00'),
  status: QRCodeStatus.GENERATED,
};

export const MOCK_APPLICATIONS_APPROVED: IApplication[] = [
  {
    id: 'app-005-uuid',
    userId: 'user-005-uuid',
    status: ApplicationStatus.APPROVED,
    type: 'passport',
    progress: 100,
    documents: [
      {
        id: 'doc-005-uuid',
        applicationId: 'app-005-uuid',
        type: 'national_id',
        fileName: 'national_id.pdf',
        status: DocumentStatus.APPROVED,
        uploadedAt: new Date('2024-01-15'),
        reviewedAt: new Date('2024-01-20'),
      },
      {
        id: 'doc-006-uuid',
        applicationId: 'app-005-uuid',
        type: 'birth_certificate',
        fileName: 'birth_certificate.pdf',
        status: DocumentStatus.APPROVED,
        uploadedAt: new Date('2024-01-15'),
        reviewedAt: new Date('2024-01-20'),
      },
    ],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20'),
    submittedAt: new Date('2024-01-15'),
  },
];

export const MOCK_NOTIFICATIONS_APPROVED: INotification[] = [
  {
    id: 'notif-005-1',
    userId: 'user-005-uuid',
    type: NotificationType.DOCUMENT_APPROVED,
    title: 'تمت الموافقة على المستندات',
    message: 'تمت الموافقة على جميع المستندات المرفوعة',
    read: true,
    createdAt: new Date('2024-01-20T09:00:00'),
    relatedId: 'app-005-uuid',
  },
  {
    id: 'notif-005-2',
    userId: 'user-005-uuid',
    type: NotificationType.PASSPORT_APPROVED,
    title: 'تمت الموافقة على جواز السفر',
    message: 'تم إصدار جواز السفر الرقمي الخاص بك',
    read: true,
    createdAt: new Date('2024-01-20T10:00:00'),
    relatedId: 'passport-005-uuid',
  },
  {
    id: 'notif-005-3',
    userId: 'user-005-uuid',
    type: NotificationType.QR_GENERATED,
    title: 'تم إنشاء رمز QR',
    message: 'تم إنشاء رمز QR الخاص بجواز السفر الرقمي',
    read: true,
    createdAt: new Date('2024-01-20T11:00:00'),
    relatedId: 'qr-005-uuid',
  },
];

// ============================================================================
// SCENARIO 6: DOCUMENT REJECTED (Need to Resubmit)
// ============================================================================
export const MOCK_APPLICATIONS_REJECTED: IApplication[] = [
  {
    id: 'app-006-uuid',
    userId: 'user-006-uuid',
    status: ApplicationStatus.REJECTED,
    type: 'passport',
    progress: 75,
    documents: [
      {
        id: 'doc-007-uuid',
        applicationId: 'app-006-uuid',
        type: 'national_id',
        fileName: 'national_id.pdf',
        status: DocumentStatus.REJECTED,
        uploadedAt: new Date('2024-01-15'),
        reviewedAt: new Date('2024-01-18'),
        rejectionReason: 'الصورة غير واضحة، يرجى إعادة التحميل',
      },
    ],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-18'),
    submittedAt: new Date('2024-01-15'),
  },
];

export const MOCK_NOTIFICATIONS_REJECTED: INotification[] = [
  {
    id: 'notif-006-1',
    userId: 'user-006-uuid',
    type: NotificationType.DOCUMENT_REJECTED,
    title: 'تم رفض المستند',
    message: 'الصورة غير واضحة، يرجى إعادة التحميل',
    read: false,
    createdAt: new Date('2024-01-18T14:00:00'),
    relatedId: 'doc-007-uuid',
  },
];

// ============================================================================
// SUMMARY OF TEST SCENARIOS
// ============================================================================
export const USER_SCENARIOS = {
  ZERO_STATUS: {
    user: MOCK_USER_ZERO_STATUS,
    notifications: MOCK_NOTIFICATIONS_ZERO_STATUS,
    applications: [],
    passport: null,
    qrCode: null,
    description:
      'New user - just registered, no profile data. Only shows welcome notification and empty inbox.',
  },
  PROFILE_INCOMPLETE: {
    user: MOCK_USER_PROFILE_INCOMPLETE,
    notifications: [],
    applications: [],
    passport: null,
    qrCode: null,
    description:
      'User started registration but did not complete profile. No documents to upload yet.',
  },
  PROFILE_COMPLETE: {
    user: MOCK_USER_PROFILE_COMPLETE,
    notifications: [],
    applications: MOCK_APPLICATIONS_DRAFT,
    passport: null,
    qrCode: null,
    description:
      'Profile completed. Dashboard shows document upload buttons. Ready to submit application.',
  },
  DOCUMENTS_SUBMITTED: {
    user: MOCK_USER_DOCUMENTS_SUBMITTED,
    notifications: MOCK_NOTIFICATIONS_DOCUMENTS_SUBMITTED,
    applications: MOCK_APPLICATIONS_SUBMITTED,
    passport: null,
    qrCode: null,
    description:
      'Documents submitted and under review. Shows pending notifications. No passport yet.',
  },
  APPROVED: {
    user: MOCK_USER_APPROVED,
    notifications: MOCK_NOTIFICATIONS_APPROVED,
    applications: MOCK_APPLICATIONS_APPROVED,
    passport: MOCK_PASSPORT_APPROVED,
    qrCode: MOCK_QR_CODE,
    description:
      'Passport approved. Shows passport card with QR code on dashboard. Multiple notifications showing the approval journey.',
  },
  DOCUMENT_REJECTED: {
    user: MOCK_USER_DOCUMENTS_SUBMITTED,
    notifications: MOCK_NOTIFICATIONS_REJECTED,
    applications: MOCK_APPLICATIONS_REJECTED,
    passport: null,
    qrCode: null,
    description:
      'Document rejected. Shows notification with rejection reason. User needs to resubmit.',
  },
};
