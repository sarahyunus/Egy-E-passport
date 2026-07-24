# API Mocking Setup Guide

## Quick Start - Skip Login & Test Features

You now have a fully functional API mocking system. Here's how to use it:

---

## **METHOD 1: Enable Mock Mode in Environment** ✅ EASIEST

### Step 1: Enable Mock Data
Open `src/environments/environment.development.ts`:

```typescript
export const environment = {
  baseApiUrl: 'https://egypassport.runasp.net',
  useMockData: true,  // ← Change to TRUE to enable mocking
  mockDelay: 500,     // Simulates network delay
};
```

### Step 2: Start the App
```bash
npm start
```

### Step 3: Test
1. Go to `http://localhost:4200/login`
2. Enter ANY email and password
3. Click Login → You'll get instant mock response ✅
4. Navigate to `/documents` → See mock documents ✅

**No real API calls are made!**

---

## **METHOD 2: Bypass Login Using Browser Console**

Even simpler - skip the login UI entirely:

### Step 1: Start app
```bash
npm start
```

### Step 2: Open Browser DevTools Console (F12)

### Step 3: Paste this:
```javascript
// Set mock token in localStorage
localStorage.setItem('token', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjMiLCJuYW1lIjoiQWhtZWQiLCJpYXQiOjE1MTYyMzkwMjJ9.TJVA95OrM7E2cBab30RMHrHDcEfxjoYZgeFONFh7HgQ');

// Navigate to your feature
window.location.href = '/documents';
```

### Step 4: Press Enter
You're now logged in and can test your feature! ✅

---

## **METHOD 3: Create Auto-Login Script**

Create a component that auto-logs you in during development:

**File:** `src/app/features/dev-helpers/auto-login.component.ts`

```typescript
import { Component, effect, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MOCK_AUTH_TOKEN } from '../../core/mocks/mock-auth.data';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-auto-login',
  standalone: true,
  template: `
    <div class="alert alert-warning">
      🔧 Development Mode - Auto-Login Enabled
      <button (click)="logout()" class="btn btn-sm btn-danger ms-2">Logout</button>
    </div>
  `,
})
export class AutoLoginComponent {
  private router = inject(Router);

  constructor() {
    // Only auto-login in development with mock mode
    if (environment.useMockData && !localStorage.getItem('token')) {
      console.log('🔵 Auto-logging in with mock token...');
      localStorage.setItem('token', MOCK_AUTH_TOKEN);
      this.router.navigate(['/documents']);
    }
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
```

Then add to your main layout:

```html
<app-auto-login *ngIf="isDevelopment()"></app-auto-login>
<router-outlet></router-outlet>
```

---

## **METHOD 4: Direct Route Protection Bypass**

Modify your route guard to allow mock mode:

**File:** `src/app/guards/auth.guard.ts` (Create if doesn't exist)

```typescript
import { Injectable, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { environment } from '../../environments/environment';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');

  // Allow access in mock mode
  if (environment.useMockData) {
    return true;
  }

  if (!token) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};
```

Add to routes:

```typescript
{
  path: 'documents',
  loadComponent: () => import(...).then(m => m.DocumentsComponent),
  canActivate: [authGuard],
}
```

---

## **Customize Mock Data**

### Add/Edit Mock Responses

**File:** `src/app/core/mocks/mock-documents.data.ts`

```typescript
export const MOCK_DOCUMENTS = [
  {
    id: '1',
    title: 'Passport',
    status: 'verified',
    uploadedAt: '2024-06-15T10:30:00Z',
    expiryDate: '2028-06-15T00:00:00Z',
  },
  // Add more mock documents here
];
```

### Add New Mock Endpoints

**File:** `src/app/Interceptors/mock.interceptor.ts`

```typescript
// Add this new section:
if (req.url.includes('/api/visas') && req.method === 'GET') {
  console.log('🔵 [MOCK] GET /api/visas');
  return of(MOCK_VISAS_RESPONSE).pipe(delay(mockDelay));
}
```

---

## **Testing Different Scenarios**

### Test Success Response
```typescript
// Mock returns success
export const MOCK_DOCUMENTS_RESPONSE = {
  data: [...documents],
  totalCount: 3,
};
```

### Test Error Response
Modify interceptor to return error:

```typescript
if (req.url.includes('/api/documents') && req.method === 'GET') {
  // Simulate error
  return throwError(() => new HttpErrorResponse({
    error: 'Failed to load documents',
    status: 500,
    statusText: 'Server Error',
  }));
}
```

### Test Loading Delay
Increase mock delay to test loading spinners:

```typescript
export const environment = {
  baseApiUrl: 'https://egypassport.runasp.net',
  useMockData: true,
  mockDelay: 3000,  // 3 seconds delay - see loading spinner!
};
```

---

## **Console Helpers**

Use these in Browser Console for quick testing:

```javascript
// Check if authenticated
localStorage.getItem('token');

// Logout
localStorage.removeItem('token');
window.location.reload();

// See all mock API calls (check console)
// They show as: 🔵 [MOCK] GET /api/documents
```

---

## **When to Use Mock vs Real API**

| Scenario | Use Mock | Use Real |
|----------|----------|----------|
| Developing new feature | ✅ Yes | ❌ No |
| Testing error handling | ✅ Yes | ❌ No |
| Testing UI/UX flows | ✅ Yes | ❌ No |
| Integration testing | ❌ No | ✅ Yes |
| Final QA/UAT | ❌ No | ✅ Yes |
| Production deployment | ❌ No | ✅ Yes |

---

## **Disable Mock for Specific Endpoints**

If you want to test one real endpoint while mocking others:

```typescript
// In mock.interceptor.ts
if (req.url.includes('/api/my-real-endpoint')) {
  return next(req); // Pass to real API, skip mock
}
```

---

## **Build for Production (Always Disable Mock)**

```bash
# Production build - mock is disabled automatically
npm run build

# Verify mock is off:
# cat dist/egy-passport/index.html | grep useMockData
# Should show: useMockData: false
```

---

## **Troubleshooting**

### ❌ Getting real API errors instead of mocks
- Check `useMockData: true` in `environment.development.ts`
- Check console for `🔵 [MOCK]` logs
- Verify `ng serve` uses development environment

### ❌ Token not persisting
```javascript
// Set in console:
localStorage.setItem('token', 'your_token_here');
```

### ❌ Mock data not showing
- Restart `ng serve`
- Clear browser cache (Ctrl+Shift+Delete)
- Check network tab - should see `🔵` logs in console

---

## **Next Steps**

1. ✅ Enable `useMockData: true` in environment.development.ts
2. ✅ Run `npm start`
3. ✅ Try logging in with any credentials
4. ✅ Navigate to `/documents` to test your feature
5. ✅ Add your own mock endpoints as needed
