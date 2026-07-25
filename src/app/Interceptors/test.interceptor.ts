import { HttpEvent, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { delay, Observable, of } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  MOCK_LOGIN_RESPONSE,
  USER_TEST_STATES,
  TestStateKey,
  MOCK_PASSPORT_APPROVED,
  MOCK_QR_CODE,
} from '../core/mocks/test-users.mock';

/**
 * COMPREHENSIVE MOCK INTERCEPTOR FOR TESTING
 * - Handles full user journey
 * - Supports all test states
 * - Admin approval/rejection workflow
 * - Document upload simulation
 */

// Global state for testing
let currentTestState: TestStateKey = 'PROFILE_COMPLETE'; // Default state for testing
let currentAppData: any = USER_TEST_STATES[currentTestState];

function mockResponse<T>(body: T, mockDelay: number): Observable<HttpEvent<unknown>> {
  return of(new HttpResponse<T>({ status: 200, statusText: 'OK', body })).pipe(delay(mockDelay));
}

export const testInterceptor: HttpInterceptorFn = (req, next) => {
  if (!environment.useMockData) {
    return next(req);
  }

  const mockDelay = environment.mockDelay || 500;
  const url = req.url.toLowerCase();

  // ============================================================================
  // AUTHENTICATION
  // ============================================================================

  if (url.includes('/api/auth/login') && req.method === 'POST') {
    console.log('🔵 [MOCK] POST /api/auth/login');
    const body = req.body as any;

    // Accept test credentials: a@a.a / Aa@12345678
    if (body?.email === 'a@a.a' && body?.password === 'Aa@12345678') {
      // Start from PROFILE_COMPLETE state for testing
      currentTestState = 'PROFILE_COMPLETE';
      currentAppData = USER_TEST_STATES[currentTestState];

      return mockResponse(MOCK_LOGIN_RESPONSE, mockDelay);
    }

    return mockResponse(
      { success: false, message: 'Invalid credentials' },
      mockDelay,
    );
  }

  if (url.includes('/api/auth/logout') && req.method === 'POST') {
    console.log('🔵 [MOCK] POST /api/auth/logout');
    return mockResponse({ success: true }, mockDelay);
  }

  // ============================================================================
  // USER PROFILE
  // ============================================================================

  if (url.includes('/api/me/profile') && req.method === 'GET') {
    console.log('🔵 [MOCK] GET /api/me/profile -', currentTestState);
    return mockResponse(currentAppData.user, mockDelay);
  }

  if (url.includes('/api/me') && req.method === 'GET' && !url.includes('/api/me/')) {
    console.log('🔵 [MOCK] GET /api/me -', currentTestState);
    return mockResponse(currentAppData.user, mockDelay);
  }

  // ============================================================================
  // APPLICATIONS (USER)
  // ============================================================================

  if (url.includes('/api/applications') && req.method === 'GET' && !url.includes('/api/admin')) {
    console.log('🔵 [MOCK] GET /api/applications -', currentTestState);
    return mockResponse([currentAppData.app], mockDelay);
  }

  if (url.includes('/api/applications') && req.method === 'POST' && (req.body as any)?.type) {
    console.log('🔵 [MOCK] POST /api/applications (create)');
    currentTestState = 'PROFILE_COMPLETE';
    currentAppData = USER_TEST_STATES[currentTestState];
    return mockResponse({ id: currentAppData.app.id, status: 'draft' }, mockDelay);
  }

  // ============================================================================
  // DOCUMENTS (USER UPLOAD)
  // ============================================================================

  if (url.includes('/api/documents') && req.method === 'POST' && req.body instanceof FormData) {
    console.log('🔵 [MOCK] POST /api/documents (file upload)');
    const documentId = `doc-${Date.now()}`;

    // Simulate document upload
    currentTestState = 'PENDING_REVIEW';
    currentAppData = USER_TEST_STATES[currentTestState];

    return mockResponse(
      {
        id: documentId,
        applicationId: currentAppData.app.id,
        fileName: 'document.pdf',
        status: 'submitted',
        uploadedAt: new Date(),
      },
      mockDelay,
    );
  }

  if (url.includes('/api/documents') && req.method === 'GET') {
    console.log('🔵 [MOCK] GET /api/documents');
    return mockResponse(currentAppData.app.documents || [], mockDelay);
  }

  // ============================================================================
  // WALLET & PASSPORT
  // ============================================================================

  if (url.includes('/api/wallet/passport') && req.method === 'GET') {
    console.log('🔵 [MOCK] GET /api/wallet/passport -', currentTestState);
    if (currentTestState === 'APPROVED' && currentAppData.passport) {
      return mockResponse(currentAppData.passport, mockDelay);
    }
    return mockResponse(
      { error: 'Passport not issued yet' },
      mockDelay,
    );
  }

  if (url.includes('/api/wallet/qr') && req.method === 'GET') {
    console.log('🔵 [MOCK] GET /api/wallet/qr -', currentTestState);
    if (currentTestState === 'APPROVED' && currentAppData.qrCode) {
      return mockResponse(currentAppData.qrCode, mockDelay);
    }
    return mockResponse(
      { error: 'QR code not generated yet' },
      mockDelay,
    );
  }

  if (url.includes('/api/wallet/qr/refresh') && req.method === 'POST') {
    console.log('🔵 [MOCK] POST /api/wallet/qr/refresh');
    return mockResponse({ ...MOCK_QR_CODE, code: 'NEW-QR-' + Date.now() }, mockDelay);
  }

  // ============================================================================
  // NOTIFICATIONS
  // ============================================================================

  if (url.includes('/api/me/notifications') && req.method === 'GET') {
    console.log('🔵 [MOCK] GET /api/me/notifications -', currentTestState);
    return mockResponse(
      {
        notifications: currentAppData.notifications || [],
        total: currentAppData.notifications?.length || 0,
      },
      mockDelay,
    );
  }

  if (url.includes('/api/me/notifications') && req.method === 'PATCH') {
    console.log('🔵 [MOCK] PATCH /api/me/notifications (mark as read)');
    return mockResponse({ success: true }, mockDelay);
  }

  // ============================================================================
  // ADMIN ENDPOINTS
  // ============================================================================

  // Admin: List applications
  if (url.includes('/api/admin/applications') && req.method === 'GET' && !url.includes('{id}')) {
    console.log('🔵 [MOCK] GET /api/admin/applications');
    return mockResponse(
      {
        applications: [currentAppData.app],
        total: 1,
        pageNumber: 1,
        pageSize: 20,
      },
      mockDelay,
    );
  }

  // Admin: Get application details
  if (url.includes('/api/admin/applications') && req.method === 'GET' && url.includes(currentAppData.app.id)) {
    console.log('🔵 [MOCK] GET /api/admin/applications/:id');
    return mockResponse(currentAppData.app, mockDelay);
  }

  // Admin: Approve application
  if (url.includes('/api/admin/applications') && url.includes('/approve') && req.method === 'PATCH') {
    console.log('🔵 [MOCK] PATCH /api/admin/applications/:id/approve');
    currentTestState = 'APPROVED';
    currentAppData = USER_TEST_STATES[currentTestState];

    return mockResponse(
      {
        ...currentAppData.app,
        status: 'approved',
        approvedAt: new Date(),
      },
      mockDelay,
    );
  }

  // Admin: Reject application
  if (url.includes('/api/admin/applications') && url.includes('/reject') && req.method === 'PATCH') {
    console.log('🔵 [MOCK] PATCH /api/admin/applications/:id/reject');
    const { reasonAr, reasonEn } = (req.body as any) || {};

    currentTestState = 'REJECTED';
    currentAppData = USER_TEST_STATES[currentTestState];

    return mockResponse(
      {
        ...currentAppData.app,
        status: 'rejected',
        rejectionReasonAr: reasonAr || 'مستند غير واضح',
        rejectionReasonEn: reasonEn || 'Document not clear',
        rejectedAt: new Date(),
      },
      mockDelay,
    );
  }

  // Admin: Verify document
  if (url.includes('/api/admin/documents') && url.includes('/verify') && req.method === 'PATCH') {
    console.log('🔵 [MOCK] PATCH /api/admin/documents/:id/verify');

    // Find and update the document
    if (currentAppData.app.documents) {
      currentAppData.app.documents = currentAppData.app.documents.map((doc: any) => ({
        ...doc,
        status: 'approved',
        verifiedAt: new Date(),
      }));
    }

    return mockResponse({ success: true, status: 'approved' }, mockDelay);
  }

  // Admin: Reject document
  if (url.includes('/api/admin/documents') && url.includes('/reject') && req.method === 'PATCH') {
    console.log('🔵 [MOCK] PATCH /api/admin/documents/:id/reject');
    const { reason } = (req.body as any) || {};

    currentTestState = 'REJECTED';
    currentAppData = USER_TEST_STATES[currentTestState];

    return mockResponse(
      {
        success: true,
        status: 'rejected',
        rejectionReason: reason || 'Image not clear',
      },
      mockDelay,
    );
  }

  // ============================================================================
  // TEST CONTROL ENDPOINTS (Development Only)
  // ============================================================================

  if (url.includes('/api/test/set-state') && req.method === 'POST') {
    const newState = (req.body as any)?.state as TestStateKey;
    if (newState && USER_TEST_STATES[newState]) {
      currentTestState = newState;
      currentAppData = USER_TEST_STATES[newState];
      console.log('🔵 [MOCK] Test state changed to:', newState);
      return mockResponse({ success: true, state: newState }, mockDelay);
    }
  }

  if (url.includes('/api/test/get-state') && req.method === 'GET') {
    console.log('🔵 [MOCK] Test state:', currentTestState);
    return mockResponse({ state: currentTestState }, mockDelay);
  }

  // ============================================================================
  // FALLBACK
  // ============================================================================

  console.log('🔵 [MOCK] Unhandled:', req.method, req.url);
  return next(req);
};
