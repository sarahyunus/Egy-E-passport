import { HttpEvent, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { delay, Observable, of } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  MOCK_LOGIN_RESPONSE,
  MOCK_SIGNUP_RESPONSE,
  MOCK_FORGOT_PASSWORD_RESPONSE,
  MOCK_RESET_PASSWORD_RESPONSE,
} from '../core/mocks/mock-auth.data';
import { MOCK_DOCUMENTS_RESPONSE } from '../core/mocks/mock-documents.data';
import { MOCK_NOTIFICATIONS_RESPONSE } from '../core/mocks/mock-notifications.data';
import {
  MOCK_WALLET,
  MOCK_PASSPORT,
  MOCK_QR_CODE,
} from '../core/mocks/mock-wallet.data';
import {
  MOCK_APPLICATION,
  MOCK_APPLICATION_STATUS,
  MOCK_APPLICATIONS_LIST,
} from '../core/mocks/mock-applications.data';

/**
 * Mock HTTP Interceptor
 * Intercepts API calls and returns mock data when useMockData is enabled
 * Simulates network delay for realistic testing
 */

/** Wrap a mock payload into a real HttpEvent (HttpResponse) so it satisfies HttpInterceptorFn's return type. */
function mockResponse<T>(body: T, mockDelay: number): Observable<HttpEvent<unknown>> {
  return of(new HttpResponse<T>({ status: 200, statusText: 'OK', body })).pipe(delay(mockDelay));
}

export const mockInterceptor: HttpInterceptorFn = (req, next) => {
  // Skip mocking if disabled
  if (!environment.useMockData) {
    return next(req);
  }

  const mockDelay = environment.mockDelay || 500;

  // ──────────────────────────────────────────────────────
  // AUTHENTICATION ENDPOINTS
  // ──────────────────────────────────────────────────────

  if (req.url.includes('/api/auth/login') && req.method === 'POST') {
    console.log('🔵 [MOCK] POST /api/auth/login');
    return mockResponse(MOCK_LOGIN_RESPONSE, mockDelay);
  }

  if (req.url.includes('/api/auth/register') && req.method === 'POST') {
    console.log('🔵 [MOCK] POST /api/auth/register');
    return mockResponse(MOCK_SIGNUP_RESPONSE, mockDelay);
  }

  if (req.url.includes('/api/otp/resend') && req.method === 'POST') {
    console.log('🔵 [MOCK] POST /api/otp/resend');
    return mockResponse({ success: true, message: 'OTP resent successfully' }, mockDelay);
  }

  if (req.url.includes('/api/auth/forgot-password') && req.method === 'POST') {
    console.log('🔵 [MOCK] POST /api/auth/forgot-password');
    return mockResponse(MOCK_FORGOT_PASSWORD_RESPONSE, mockDelay);
  }

  if (req.url.includes('/api/auth/reset-password') && req.method === 'POST') {
    console.log('🔵 [MOCK] POST /api/auth/reset-password');
    return mockResponse(MOCK_RESET_PASSWORD_RESPONSE, mockDelay);
  }

  if (req.url.includes('/api/auth/logout') && req.method === 'POST') {
    console.log('🔵 [MOCK] POST /api/auth/logout');
    return mockResponse({ success: true }, mockDelay);
  }

  // ──────────────────────────────────────────────────────
  // DOCUMENTS ENDPOINTS
  // ──────────────────────────────────────────────────────

  if (req.url.includes('/api/documents') && req.method === 'GET') {
    console.log('🔵 [MOCK] GET /api/documents');
    return mockResponse(MOCK_DOCUMENTS_RESPONSE, mockDelay);
  }

  if (req.url.includes('/api/documents') && req.method === 'POST') {
    console.log('🔵 [MOCK] POST /api/documents (upload)');
    return mockResponse({ success: true, id: '4' }, mockDelay);
  }

  // ──────────────────────────────────────────────────────
  // NOTIFICATIONS ENDPOINTS
  // ──────────────────────────────────────────────────────

  if (req.url.includes('/api/me/notifications') && req.method === 'GET') {
    console.log('🔵 [MOCK] GET /api/me/notifications');
    return mockResponse(MOCK_NOTIFICATIONS_RESPONSE, mockDelay);
  }

  if (req.url.includes('/api/me/notifications') && req.method === 'PATCH') {
    console.log('🔵 [MOCK] PATCH /api/me/notifications (mark as read)');
    return mockResponse({ success: true }, mockDelay);
  }

  // ──────────────────────────────────────────────────────
  // USER/PROFILE ENDPOINTS
  // ──────────────────────────────────────────────────────

  if (req.url.includes('/api/me') && req.method === 'GET') {
    console.log('🔵 [MOCK] GET /api/me');
    return mockResponse(
      {
        id: '123',
        fullName: 'Ahmed Mohamed Ali',
        email: 'ahmed@example.com',
        mobileNumber: '201001234567',
        isEmailVerified: true,
        isMobileVerified: true,
        createdAt: '2024-01-01T00:00:00Z',
        role: 'user',
        isActive: true,
      },
      mockDelay,
    );
  }

  // ──────────────────────────────────────────────────────
  // WALLET ENDPOINTS
  // ──────────────────────────────────────────────────────

  if (req.url.includes('/api/wallet') && req.method === 'GET' && !req.url.includes('/qr') && !req.url.includes('/passport')) {
    console.log('🔵 [MOCK] GET /api/wallet');
    return mockResponse(MOCK_WALLET, mockDelay);
  }

  if (req.url.includes('/api/wallet/passport') && req.method === 'GET' && !req.url.includes('/pdf')) {
    console.log('🔵 [MOCK] GET /api/wallet/passport');
    return mockResponse(MOCK_PASSPORT, mockDelay);
  }

  if (req.url.includes('/api/wallet/qr') && req.method === 'GET' && !req.url.includes('/refresh')) {
    console.log('🔵 [MOCK] GET /api/wallet/qr');
    return mockResponse(MOCK_QR_CODE, mockDelay);
  }

  if (req.url.includes('/api/wallet/qr/refresh') && req.method === 'POST') {
    console.log('🔵 [MOCK] POST /api/wallet/qr/refresh');
    return mockResponse(
      {
        ...MOCK_QR_CODE,
        qrCode: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
      },
      mockDelay,
    );
  }

  if (req.url.includes('/api/wallet/passport/pdf') && req.method === 'GET') {
    console.log('🔵 [MOCK] GET /api/wallet/passport/pdf');
    // Return a mock PDF blob
    const mockPdfContent = 'Mock PDF Content';
    const blob = new Blob([mockPdfContent], { type: 'application/pdf' });
    return mockResponse(blob, mockDelay);
  }

  // ──────────────────────────────────────────────────────
  // APPLICATIONS ENDPOINTS
  // ──────────────────────────────────────────────────────

  if (req.url.includes('/api/applications/draft') && req.method === 'POST') {
    console.log('🔵 [MOCK] POST /api/applications/draft');
    return mockResponse(
      {
        id: 'app-' + Date.now(),
        status: 'draft',
        createdAt: new Date().toISOString(),
      },
      mockDelay,
    );
  }

  if (req.url.includes('/api/applications') && req.url.includes('/personal-info') && req.method === 'PUT') {
    console.log('🔵 [MOCK] PUT /api/applications/{id}/personal-info');
    return mockResponse(
      {
        ...MOCK_APPLICATION,
        personalInfo: req.body,
        updatedAt: new Date().toISOString(),
      },
      mockDelay,
    );
  }

  if (req.url.includes('/api/applications') && req.url.includes('/documents') && req.method === 'POST') {
    console.log('🔵 [MOCK] POST /api/applications/{id}/documents');
    return mockResponse(
      {
        documentId: 'doc-' + Date.now(),
        documentType: 'document',
        uploadedAt: new Date().toISOString(),
        status: 'uploaded',
      },
      mockDelay,
    );
  }

  if (req.url.includes('/api/applications') && req.url.includes('/submit') && req.method === 'POST') {
    console.log('🔵 [MOCK] POST /api/applications/{id}/submit');
    return mockResponse(
      {
        ...MOCK_APPLICATION,
        status: 'submitted',
        submittedAt: new Date().toISOString(),
        referenceNumber: 'REF-' + Math.random().toString(36).substring(2, 11).toUpperCase(),
      },
      mockDelay,
    );
  }

  if (req.url.includes('/api/applications') && req.url.includes('/status') && req.method === 'GET') {
    console.log('🔵 [MOCK] GET /api/applications/{id}/status');
    return mockResponse(MOCK_APPLICATION_STATUS, mockDelay);
  }

  if (req.url.includes('/api/applications') && req.method === 'GET') {
    console.log('🔵 [MOCK] GET /api/applications');
    return mockResponse(
      {
        data: MOCK_APPLICATIONS_LIST,
        totalCount: MOCK_APPLICATIONS_LIST.length,
      },
      mockDelay,
    );
  }

  // ──────────────────────────────────────────────────────
  // For any other requests, pass through to real API
  // ──────────────────────────────────────────────────────

  return next(req);
};
