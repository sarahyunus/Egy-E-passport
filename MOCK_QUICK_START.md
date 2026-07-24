# Quick Reference - Skip Login & Test Features in 30 Seconds

## 🚀 FASTEST WAY TO TEST

### Option A: Auto-Login (Recommended)
```bash
# 1. Open src/environments/environment.development.ts
# 2. Change useMockData to TRUE
# 3. Run: npm start
# 4. Go to http://localhost:4200
# 5. It auto-logs you in with mock data ✅
```

### Option B: Console Login (Takes 5 seconds)
```bash
# 1. Run: npm start
# 2. Press F12 (open DevTools)
# 3. Paste this in Console:
localStorage.setItem('token', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjMiLCJuYW1lIjoiQWhtZWQiLCJpYXQiOjE1MTYyMzkwMjJ9.TJVA95OrM7E2cBab30RMHrHDcEfxjoYZgeFONFh7HgQ');
window.location.href = '/documents';
# 4. Press Enter ✅
```

---

## 📁 Files Created

```
✅ src/environments/environment.mock.ts          (Reference template)
✅ src/environments/environment.development.ts   (UPDATED - mock enabled)
✅ src/environments/environment.ts               (UPDATED - mock disabled)
✅ src/app/app.config.ts                         (UPDATED - mock interceptor added)
✅ src/app/Interceptors/mock.interceptor.ts      (NEW - intercepts all API calls)
✅ src/app/core/mocks/mock-auth.data.ts          (Mock login responses)
✅ src/app/core/mocks/mock-documents.data.ts     (Mock documents)
✅ src/app/core/mocks/mock-notifications.data.ts (Mock notifications)
✅ MOCKING_GUIDE.md                              (Full documentation)
```

---

## 🎯 What Gets Mocked

All API endpoints return instant mock responses:

| Endpoint | Method | Mocked Response |
|----------|--------|-----------------|
| `/api/auth/login` | POST | Login success + token |
| `/api/auth/register` | POST | Registration success |
| `/api/auth/forgot-password` | POST | Reset code sent |
| `/api/documents` | GET | 3 sample documents |
| `/api/me/notifications` | GET | Sample notifications |
| `/api/me` | GET | User profile data |

---

## 🔧 Toggle Mocking On/Off

**Development (with mock - CURRENT):**
```typescript
// src/environments/environment.development.ts
export const environment = {
  useMockData: true,  // ← Mock is ENABLED
};
```

**Production (without mock - AUTO):**
```typescript
// src/environments/environment.ts
export const environment = {
  useMockData: false,  // ← Mock is DISABLED
};
```

---

## 📊 Mock Behavior

- ⚡ Instant responses (configurable delay)
- 🔵 Console logs all mock calls: `🔵 [MOCK] GET /api/documents`
- 🚫 No real HTTP requests sent
- 💾 No real backend needed
- 🔄 Works offline!

---

## 🧪 Test Your Feature

```typescript
// Your component just works with mock data:

export class MyComponent {
  constructor(private api: MyService) {
    this.api.getData().subscribe(data => {
      console.log(data); // Mock data ✅
    });
  }
}
```

---

## 🎨 Customize Mock Data

**Add more documents:**
```typescript
// src/app/core/mocks/mock-documents.data.ts
export const MOCK_DOCUMENTS = [
  { id: '1', title: 'Passport', status: 'verified' },
  { id: '2', title: 'National ID', status: 'pending' },
  // Add yours here...
];
```

**Add new API endpoint:**
```typescript
// src/app/Interceptors/mock.interceptor.ts
if (req.url.includes('/api/my-endpoint') && req.method === 'GET') {
  return of(MY_MOCK_DATA).pipe(delay(mockDelay));
}
```

---

## ✅ Verification

Check console in DevTools - you should see:
```
🔵 [MOCK] POST /api/auth/login
🔵 [MOCK] GET /api/documents
🔵 [MOCK] GET /api/me/notifications
```

---

## 📝 Common Tasks

| Task | Command |
|------|---------|
| Start with mocking | `npm start` |
| View mock data | Check `src/app/core/mocks/` |
| Add new mock endpoint | Edit `mock.interceptor.ts` |
| Disable mock temporarily | Set `useMockData: false` in environment |
| Test error scenarios | Modify `mock.interceptor.ts` to return errors |

---

## 🚨 Important Notes

✅ **DO:**
- Use mock mode for development
- Use mock mode to test UI/UX
- Leave mock enabled in development
- Test with mock before testing real API

❌ **DON'T:**
- Deploy to production with `useMockData: true`
- Use mock token in real backend tests
- Forget to set `useMockData: false` for production

---

## 📚 Need Help?

See full guide: [MOCKING_GUIDE.md](./MOCKING_GUIDE.md)

---

## 🎉 You're Ready!

1. Run: `npm start`
2. Go to: `http://localhost:4200`
3. Login with any credentials
4. Start developing your feature! 🚀
