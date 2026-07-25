/**
 * MOCK DATA FOR COMPLETE USER JOURNEY TESTING
 * Test credentials: email: a@a.a | password: Aa@12345678
 */

// ============================================================================
// TEST USER DATA
// ============================================================================

export const TEST_USER = {
  id: 'user-123-uuid',
  email: 'a@a.a',
  password: 'Aa@12345678',
  name: 'أحمد محمد علي',
  nationalId: '30001011234567',
  phone: '+201001234567',
  registrationDate: new Date(),
};

// ============================================================================
// STATE 1: ZERO STATUS - Just Registered (No Profile Data)
// ============================================================================

export const MOCK_USER_ZERO = {
  id: TEST_USER.id,
  email: TEST_USER.email,
  name: TEST_USER.name,
  nationalId: TEST_USER.nationalId,
  phone: TEST_USER.phone,
  statusLevel: 0,
  passportStatus: 'not_created',
  qrCodeStatus: 'not_generated',
  createdAt: new Date(),
};

export const MOCK_APP_ZERO = {
  id: 'app-001-uuid',
  userId: TEST_USER.id,
  status: 'draft',
  type: 'passport',
  progress: 0,
  documents: [],
  createdAt: new Date(),
  updatedAt: new Date(),
};

// ============================================================================
// STATE 2: PROFILE COMPLETE - Documents Ready to Upload
// ============================================================================

export const MOCK_USER_PROFILE_COMPLETE = {
  ...TEST_USER,
  statusLevel: 2,
};

export const MOCK_APP_PROFILE_COMPLETE = {
  id: 'app-002-uuid',
  userId: TEST_USER.id,
  status: 'draft',
  type: 'passport',
  progress: 0,
  documents: [
    { id: 'doc-001', type: 'national_id', status: 'pending' },
    { id: 'doc-002', type: 'birth_certificate', status: 'pending' },
    { id: 'doc-003', type: 'vaccination_card', status: 'pending' },
    { id: 'doc-004', type: 'police_clearance', status: 'pending' },
  ],
  createdAt: new Date(),
  updatedAt: new Date(),
};

// ============================================================================
// STATE 3: DOCUMENTS UPLOADED - Pending Review
// ============================================================================

export const MOCK_USER_PENDING_REVIEW = {
  ...TEST_USER,
  statusLevel: 3,
};

export const MOCK_APP_PENDING_REVIEW = {
  id: 'app-003-uuid',
  userId: TEST_USER.id,
  status: 'submitted',
  type: 'passport',
  progress: 100,
  documents: [
    { id: 'doc-001', type: 'national_id', status: 'submitted', uploadedAt: new Date() },
    { id: 'doc-002', type: 'birth_certificate', status: 'submitted', uploadedAt: new Date() },
    { id: 'doc-003', type: 'vaccination_card', status: 'submitted', uploadedAt: new Date() },
    { id: 'doc-004', type: 'police_clearance', status: 'submitted', uploadedAt: new Date() },
  ],
  submittedAt: new Date(),
  createdAt: new Date(),
  updatedAt: new Date(),
};

// ============================================================================
// STATE 4: DOCUMENTS APPROVED - Passport Issued
// ============================================================================

export const MOCK_USER_APPROVED = {
  ...TEST_USER,
  statusLevel: 4,
  passportStatus: 'approved',
  qrCodeStatus: 'generated',
};

export const MOCK_APP_APPROVED = {
  id: 'app-004-uuid',
  userId: TEST_USER.id,
  status: 'approved',
  type: 'passport',
  progress: 100,
  documents: [
    {
      id: 'doc-001',
      type: 'national_id',
      status: 'approved',
      uploadedAt: new Date(),
      verifiedAt: new Date(),
    },
    {
      id: 'doc-002',
      type: 'birth_certificate',
      status: 'approved',
      uploadedAt: new Date(),
      verifiedAt: new Date(),
    },
    {
      id: 'doc-003',
      type: 'vaccination_card',
      status: 'approved',
      uploadedAt: new Date(),
      verifiedAt: new Date(),
    },
    {
      id: 'doc-004',
      type: 'police_clearance',
      status: 'approved',
      uploadedAt: new Date(),
      verifiedAt: new Date(),
    },
  ],
  approvedAt: new Date(),
  submittedAt: new Date(),
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const MOCK_PASSPORT_APPROVED = {
  id: 'passport-uuid',
  userId: TEST_USER.id,
  number: 'EP-2025-001234',
  issuedDate: new Date(),
  expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + 10)),
  status: 'approved',
  name: TEST_USER.name,
  nationalId: TEST_USER.nationalId,
  qrCode: 'QR-CODE-DATA-123456',
  pdfUrl: '/assets/passports/EP-2025-001234.pdf',
};

export const MOCK_QR_CODE = {
  id: 'qr-uuid',
  passportId: 'passport-uuid',
  code: 'QR-CODE-DATA-123456',
  imageUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMQAAADECAYAAAD8a+5r...',
  generatedAt: new Date(),
  expiryDate: new Date(new Date().setDate(new Date().getDate() + 30)),
  status: 'generated',
};

// ============================================================================
// STATE 5: DOCUMENT REJECTED - Needs Resubmission
// ============================================================================

export const MOCK_APP_REJECTED = {
  id: 'app-005-uuid',
  userId: TEST_USER.id,
  status: 'rejected',
  type: 'passport',
  progress: 50,
  documents: [
    {
      id: 'doc-001',
      type: 'national_id',
      status: 'rejected',
      uploadedAt: new Date(),
      rejectionReason: 'صورة غير واضحة، يرجى إعادة التحميل بجودة أعلى',
      rejectionReasonEn: 'Image not clear, please re-upload with higher quality',
    },
    {
      id: 'doc-002',
      type: 'birth_certificate',
      status: 'approved',
      uploadedAt: new Date(),
      verifiedAt: new Date(),
    },
  ],
  submittedAt: new Date(),
  createdAt: new Date(),
  updatedAt: new Date(),
};

// ============================================================================
// NOTIFICATIONS FOR DIFFERENT SCENARIOS
// ============================================================================

export const MOCK_NOTIFICATIONS_ZERO = [];

export const MOCK_NOTIFICATIONS_WELCOME = [
  {
    id: 'notif-001',
    userId: TEST_USER.id,
    type: 'welcome',
    title: 'أهلاً وسهلاً',
    titleEn: 'Welcome',
    message: 'مرحباً بك في خدمة جواز السفر الرقمي المصري',
    messageEn: 'Welcome to Egyptian Digital Passport Service',
    read: false,
    createdAt: new Date(),
    severity: 'info',
  },
];

export const MOCK_NOTIFICATIONS_UNDER_REVIEW = [
  {
    id: 'notif-002',
    userId: TEST_USER.id,
    type: 'document_received',
    title: 'تم استقبال المستندات',
    titleEn: 'Documents Received',
    message: 'تم استقبال مستنداتك بنجاح وجاري المراجعة',
    messageEn: 'Your documents have been received successfully and are under review',
    read: false,
    createdAt: new Date(),
    severity: 'info',
  },
  {
    id: 'notif-003',
    userId: TEST_USER.id,
    type: 'document_under_review',
    title: 'جاري مراجعة المستندات',
    titleEn: 'Documents Under Review',
    message: 'فريقنا يقوم بمراجعة مستنداتك الآن',
    messageEn: 'Our team is currently reviewing your documents',
    read: false,
    createdAt: new Date(new Date().getTime() + 60000),
    severity: 'info',
  },
];

export const MOCK_NOTIFICATIONS_APPROVED = [
  ...MOCK_NOTIFICATIONS_UNDER_REVIEW,
  {
    id: 'notif-004',
    userId: TEST_USER.id,
    type: 'document_approved',
    title: 'تمت الموافقة على المستندات',
    titleEn: 'Documents Approved',
    message: 'تمت الموافقة على جميع مستنداتك',
    messageEn: 'All your documents have been approved',
    read: false,
    createdAt: new Date(new Date().getTime() + 120000),
    severity: 'success',
  },
  {
    id: 'notif-005',
    userId: TEST_USER.id,
    type: 'passport_issued',
    title: 'تم إصدار جواز السفر',
    titleEn: 'Passport Issued',
    message: 'تم إصدار جواز السفر الرقمي الخاص بك: EP-2025-001234',
    messageEn: 'Your digital passport has been issued: EP-2025-001234',
    read: false,
    createdAt: new Date(new Date().getTime() + 180000),
    severity: 'success',
  },
  {
    id: 'notif-006',
    userId: TEST_USER.id,
    type: 'qr_generated',
    title: 'تم إنشاء رمز QR',
    titleEn: 'QR Code Generated',
    message: 'تم إنشاء رمز QR الخاص بجواز السفر الرقمي',
    messageEn: 'QR code for your digital passport has been generated',
    read: false,
    createdAt: new Date(new Date().getTime() + 240000),
    severity: 'success',
  },
];

export const MOCK_NOTIFICATIONS_REJECTED = [
  ...MOCK_NOTIFICATIONS_UNDER_REVIEW,
  {
    id: 'notif-007',
    userId: TEST_USER.id,
    type: 'document_rejected',
    title: 'تم رفض المستند',
    titleEn: 'Document Rejected',
    message: 'صورة غير واضحة، يرجى إعادة التحميل بجودة أعلى',
    messageEn: 'Image not clear, please re-upload with higher quality',
    read: false,
    createdAt: new Date(new Date().getTime() + 120000),
    severity: 'error',
    documentId: 'doc-001',
  },
];

// ============================================================================
// LOGIN RESPONSE
// ============================================================================

export const MOCK_LOGIN_RESPONSE = {
  success: true,
  token:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyLTEyMy11dWlkIiwibmFtZSI6IkFobWFkIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
  refreshToken:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c2VyLTEyMy11dWlkIiwibmFtZSI6IkFobWFkIn0.refresh-token',
  user: MOCK_USER_ZERO,
};

// ============================================================================
// STATE MANAGER
// ============================================================================

export const USER_TEST_STATES = {
  ZERO: {
    user: MOCK_USER_ZERO,
    app: MOCK_APP_ZERO,
    notifications: MOCK_NOTIFICATIONS_ZERO,
    description: 'New user - just registered, no profile data',
  },
  WELCOME: {
    user: MOCK_USER_ZERO,
    app: MOCK_APP_ZERO,
    notifications: MOCK_NOTIFICATIONS_WELCOME,
    description: 'New user with welcome notification',
  },
  PROFILE_COMPLETE: {
    user: MOCK_USER_PROFILE_COMPLETE,
    app: MOCK_APP_PROFILE_COMPLETE,
    notifications: MOCK_NOTIFICATIONS_WELCOME,
    description: 'Profile complete - documents ready to upload',
  },
  PENDING_REVIEW: {
    user: MOCK_USER_PENDING_REVIEW,
    app: MOCK_APP_PENDING_REVIEW,
    notifications: MOCK_NOTIFICATIONS_UNDER_REVIEW,
    description: 'Documents submitted - under review',
  },
  APPROVED: {
    user: MOCK_USER_APPROVED,
    app: MOCK_APP_APPROVED,
    notifications: MOCK_NOTIFICATIONS_APPROVED,
    passport: MOCK_PASSPORT_APPROVED,
    qrCode: MOCK_QR_CODE,
    description: 'Documents approved - passport issued',
  },
  REJECTED: {
    user: MOCK_USER_PENDING_REVIEW,
    app: MOCK_APP_REJECTED,
    notifications: MOCK_NOTIFICATIONS_REJECTED,
    description: 'Document rejected - needs resubmission',
  },
};

export type TestStateKey = keyof typeof USER_TEST_STATES;
