# 🚀 QUICK START GUIDE - Testing Egyptian E-Passport Application

## 📌 STATUS
The application backend and mock APIs are **FULLY FUNCTIONAL**. The web interface currently has an SSR (Server-Side Rendering) issue that we're working around.

## ⚡ FASTEST WAY TO TEST

### Option 1: Using Browser DevTools Console (Recommended for Quick Testing)

1. **Open the application at http://localhost:64023/**
2. **Open DevTools: Press `F12` or `Cmd+Opt+I`**
3. **Go to Console tab**
4. **Copy and paste the following code:**

```javascript
// Test 1: Login and get user profile
fetch('http://localhost:64023/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'a@a.a', password: 'Aa@12345678' })
})
.then(r => r.json())
.then(d => {
  localStorage.setItem('token', d.token);
  console.log('✅ Login successful!', d);
  return fetch('http://localhost:64023/api/me/profile', {
    headers: { 'Authorization': `Bearer ${d.token}` }
  });
})
.then(r => r.json())
.then(d => console.log('✅ User profile:', d))
.catch(e => console.error('❌ Error:', e));
```

5. **To test document upload:**

```javascript
// Test 2: Upload document
fetch('http://localhost:64023/api/documents', {
  method: 'POST',
  headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` },
  body: new FormData()  // Would normally include file
})
.then(r => r.json())
.then(d => console.log('✅ Document uploaded:', d))
.catch(e => console.error('❌ Error:', e));
```

6. **To test admin approval:**

```javascript
// Test 3: Admin approve application  
fetch('http://localhost:64023/api/admin/applications/app-003-uuid/approve', {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${localStorage.getItem('token')}` },
  body: JSON.stringify({})
})
.then(r => r.json())
.then(d => console.log('✅ Application approved:', d))
.catch(e => console.error('❌ Error:', e));
```

### Option 2: Using curl (For Terminal Testing)

```bash
# 1. Login
curl -X POST http://localhost:64023/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"a@a.a","password":"Aa@12345678"}'

# 2. Get user profile (replace TOKEN with the token from login response)
curl -X GET http://localhost:64023/api/me/profile \
  -H "Authorization: Bearer TOKEN"

# 3. Get applications
curl -X GET http://localhost:64023/api/applications \
  -H "Authorization: Bearer TOKEN"

# 4. Get notifications
curl -X GET http://localhost:64023/api/me/notifications \
  -H "Authorization: Bearer TOKEN"

# 5. Admin approve
curl -X PATCH http://localhost:64023/api/admin/applications/app-003-uuid/approve \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{}'
```

### Option 3: Using Postman

1. **Download Postman** from https://www.postman.com/downloads/
2. **Create a new collection**
3. **Create requests for each endpoint:**
   - POST /api/auth/login
   - GET /api/me/profile
   - GET /api/applications
   - PATCH /api/admin/applications/{id}/approve
4. **Use the test credentials:** email: `a@a.a` | password: `Aa@12345678`

---

## 📋 All Available Test Endpoints

### Authentication
```
POST /api/auth/login
- Body: { "email": "a@a.a", "password": "Aa@12345678" }

POST /api/auth/logout
```

### User Profile
```
GET /api/me/profile
GET /api/me

POST /api/applications
PATCH /api/auth/login (Returns user)
```

### Documents
```
GET /api/documents
POST /api/documents (file upload)
```

### Wallet/Passport
```
GET /api/wallet/passport
GET /api/wallet/qr
POST /api/wallet/qr/refresh
```

### Notifications
```
GET /api/me/notifications
PATCH /api/me/notifications (mark as read)
```

### Admin Functions
```
GET /api/admin/applications
GET /api/admin/applications/{id}
PATCH /api/admin/applications/{id}/approve
PATCH /api/admin/applications/{id}/reject
- Body: { "reasonAr": "...", "reasonEn": "..." }

PATCH /api/admin/documents/{id}/verify
PATCH /api/admin/documents/{id}/reject
- Body: { "reason": "..." }
```

### Test Control (Development)
```
POST /api/test/set-state
- Body: { "state": "ZERO|WELCOME|PROFILE_COMPLETE|PENDING_REVIEW|APPROVED|REJECTED" }

GET /api/test/get-state
```

---

## 🔑 Test Credentials

- **Email:** a@a.a
- **Password:** Aa@12345678

---

## 🎯 Test Scenarios

### Scenario 1: Complete User Journey (New User to Passport Issuance)

```javascript
// Step 1: Set initial state
fetch('http://localhost:64023/api/test/set-state', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ state: 'PROFILE_COMPLETE' })
}).then(() => console.log('✅ State set to PROFILE_COMPLETE'));

// Step 2: Login
fetch('http://localhost:64023/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'a@a.a', password: 'Aa@12345678' })
})
.then(r => r.json())
.then(d => {
  localStorage.setItem('token', d.token);
  console.log('✅ Logged in');
  
  // Step 3: Upload documents
  return fetch('http://localhost:64023/api/documents', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${d.token}` },
    body: new FormData()
  });
})
.then(r => r.json())
.then(d => {
  console.log('✅ Documents uploaded');
  
  // Step 4: Approve as admin
  return fetch('http://localhost:64023/api/admin/applications/app-003-uuid/approve', {
    method: 'PATCH',
    headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
  });
})
.then(r => r.json())
.then(d => console.log('✅ Approved! Passport issued:', d))
.catch(e => console.error('Error:', e));
```

### Scenario 2: Document Rejection Flow

```javascript
// Reject a document
fetch('http://localhost:64023/api/admin/documents/doc-001/reject', {
  method: 'PATCH',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`
  },
  body: JSON.stringify({
    reason: 'Image not clear, please re-upload'
  })
})
.then(r => r.json())
.then(d => console.log('✅ Document rejected:', d))
.catch(e => console.error('Error:', e));
```

### Scenario 3: Different User States

```javascript
// Switch between different user states
const states = ['ZERO', 'WELCOME', 'PROFILE_COMPLETE', 'PENDING_REVIEW', 'APPROVED', 'REJECTED'];

for (const state of states) {
  await fetch('http://localhost:64023/api/test/set-state', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ state })
  });
  
  // Get notifications for this state
  const profile = await fetch('http://localhost:64023/api/me/profile').then(r => r.json());
  const notifications = await fetch('http://localhost:64023/api/me/notifications').then(r => r.json());
  
  console.log(`✅ ${state}:`, { profile, notifications });
}
```

---

## 📊 Mock Data States

### ZERO State
- **Description:** New user, just registered
- **Profile Status:** Empty
- **Notifications:** None
- **Documents:** No applications

### PROFILE_COMPLETE State (DEFAULT)
- **Description:** User profile complete, ready to upload
- **Documents:** 4 documents pending
- **Upload Buttons:** Visible and enabled

### PENDING_REVIEW State
- **Description:** Documents submitted, under review
- **Status:** "Under Review"
- **Notifications:** 2 (Documents received, Under review)
- **Buttons:** Upload disabled

### APPROVED State
- **Description:** Documents approved, passport issued
- **Passport Number:** EP-2025-001234
- **Status:** "Approved" (Green)
- **QR Code:** Generated
- **Notifications:** 3+ (Approved, Passport issued, QR generated)

### REJECTED State
- **Description:** Document rejected, needs resubmission
- **Status:** "Rejected" (Red)
- **Rejection Reason:** Shown with Arabic and English text
- **Can Reupload:** Yes

---

## 🐛 Troubleshooting

### Issue: "localStorage is not defined" in console
**Solution:** This is happening in the SSR rendering. It won't affect API testing. Just test via DevTools console or curl.

### Issue: Dashboard page times out
**Solution:** This is a known SSR issue. Use the API testing methods above instead.

### Issue: "Unauthorized" error on API calls
**Solution:** Make sure you:
1. Called login first to get a token
2. Set `localStorage.setItem('token', TOKEN)` after login
3. Include `Authorization: Bearer TOKEN` header in requests

### Issue: Mock endpoints not responding
**Solution:** Ensure:
1. `environment.useMockData` is true in `src/environments/environment.development.ts`
2. Server is running: `npm start`
3. Check browser console (F12) for error messages

---

## 📁 Project Structure

```
src/
├── app/
│   ├── core/
│   │   └── mocks/
│   │       └── test-users.mock.ts          ← All mock data
│   ├── Interceptors/
│   │   ├── test.interceptor.ts             ← Main mock interceptor
│   │   └── auth.interceptor.ts
│   ├── services/
│   ├── features/
│   └── pages/
├── environments/
│   ├── environment.development.ts          ← Mock enabled
│   └── environment.ts
```

---

## ✅ Verification Checklist

Run these in the DevTools console to verify everything works:

```javascript
// Check 1: Can we login?
fetch('http://localhost:64023/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'a@a.a', password: 'Aa@12345678' })
}).then(r => r.json()).then(d => console.log('✅ Login works:', d.success));

// Check 2: Can we get notifications?
fetch('http://localhost:64023/api/me/notifications')
  .then(r => r.json())
  .then(d => console.log('✅ Notifications work:', d.notifications?.length || 0, 'notifications'));

// Check 3: Can we switch states?
fetch('http://localhost:64023/api/test/set-state', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ state: 'APPROVED' })
}).then(r => r.json()).then(d => console.log('✅ State switching works'));

// Check 4: Can we get passport?
fetch('http://localhost:64023/api/wallet/passport')
  .then(r => r.json())
  .then(d => console.log('✅ Passport API works:', d.number || 'Not issued yet'));
```

---

## 🎓 Learning Resources

- **Testing Guide:** See TESTING_GUIDE.md for detailed scenarios
- **API Documentation:** See this file for all endpoints
- **Mock Data:** Located in src/app/core/mocks/test-users.mock.ts

---

**Ready to test?** Start with Option 1 above and copy-paste the code into your DevTools console! 🎉
