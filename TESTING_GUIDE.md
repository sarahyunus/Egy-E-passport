# 🧪 COMPLETE TESTING GUIDE
## Full User Journey with Mock Data & Admin Workflow

---

## ✅ QUICK START

### Login Credentials
```
Email: a@a.a
Password: Aa@12345678
```

### Test URL
```
http://localhost:63407/dashboard
```

---

## 🔄 USER JOURNEY TESTING

### FLOW 1: New User Registration to Passport Issuance

#### Step 1: Login
```
1. Open http://localhost:63407
2. You'll be redirected to login page
3. Enter email: a@a.a
4. Enter password: Aa@12345678
5. Click Login
6. ✅ You'll be logged in and redirected to dashboard
```

**What Happens Behind Scenes:**
- User starts in PROFILE_COMPLETE state (documents ready to upload)
- 4 documents are available to upload
- Dashboard shows upload buttons

#### Step 2: See Upload Status
```
Dashboard will show:
✅ User greeting with name
✅ 4 document types to upload:
   - National ID (doc-001)
   - Birth Certificate (doc-002)
   - Vaccination Card (doc-003)
   - Police Clearance (doc-004)
✅ Each marked as "Pending"
✅ Progress: 0% complete
✅ Status: Ready to upload
```

#### Step 3: Upload Documents
```
1. Click on "Upload National ID" button
2. Select a file from your computer
3. Click Upload
4. ✅ Document status changes to "Submitted"
5. Repeat for other documents
```

**What Happens:**
- After upload, status transitions to PENDING_REVIEW
- Notifications appear: "Documents received", "Under review"
- Progress bar updates to 100% (all documents submitted)

#### Step 4: Notifications (Under Review)
```
Go to Notifications page (click bell icon)

You'll see:
✅ "Documents Received" - Your documents have been received
✅ "Documents Under Review" - Our team is reviewing them
```

---

## 👨‍💼 ADMIN WORKFLOW - APPROVAL

### Approve Documents (Admin Action)

**IMPORTANT:** These are API calls that simulate admin approval. In reality, an admin portal would do this.

#### Option 1: Using Test Control API (Development)

```bash
# 1. Open DevTools Console (F12)
# 2. Run this command:

fetch('http://localhost:63407/api/admin/applications/app-003-uuid/approve', {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({})
})
.then(r => r.json())
.then(d => {
  console.log('✅ Application Approved!');
  window.location.reload();
})
.catch(e => console.error('Error:', e));
```

#### Option 2: Programmatically
```typescript
// In any component console
const approveApp = async () => {
  const response = await fetch('/api/admin/applications/app-003-uuid/approve', {
    method: 'PATCH',
  });
  const data = await response.json();
  window.location.reload();
};
approveApp();
```

#### Step 4a: After Approval
```
User Dashboard will show:
✅ Passport Card: EP-2025-001234
✅ Validity: 10 years (issued today, expires 2034)
✅ Status: APPROVED (green badge)
✅ QR Code: Generated and displayed

Notifications will show:
✅ "Documents Approved" - Your documents passed review
✅ "Passport Issued" - EP-2025-001234
✅ "QR Code Generated" - Your QR code is ready

User can now:
✅ Download PDF
✅ Print passport
✅ Copy QR code
✅ Refresh QR code (regenerate)
```

---

## 👨‍💼 ADMIN WORKFLOW - REJECTION

### Reject Documents (Admin Action)

#### Run This API Call:
```bash
# In DevTools Console (F12)

fetch('http://localhost:63407/api/admin/applications/app-003-uuid/reject', {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    reasonAr: 'صورة غير واضحة، يرجى إعادة التحميل بجودة أعلى',
    reasonEn: 'Image not clear, please re-upload with higher quality'
  })
})
.then(r => r.json())
.then(d => {
  console.log('✅ Application Rejected!');
  window.location.reload();
})
.catch(e => console.error('Error:', e));
```

#### After Rejection:
```
User Notifications will show:
✅ "Document Rejected" - صورة غير واضحة، يرجى إعادة التحميل بجودة أعلى

Dashboard will show:
✅ Status: REJECTED (red badge)
✅ Documents: National ID marked as "Rejected"
✅ Action buttons: "Re-upload Document"

User can:
✅ Upload corrected document
✅ After re-upload, status returns to "Under Review"
```

---

## 🔄 ALL TEST STATES

### State 1: ZERO (New User)
```
User has just registered, no profile data yet
- No documents
- No applications
- Empty dashboard
- No notifications

Test it:
1. Open DevTools Console (F12)
2. Run: 
   fetch('/api/test/set-state', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ state: 'ZERO' })
   }).then(() => window.location.reload());
```

### State 2: WELCOME
```
User just registered, sees welcome notification
- Welcome notification
- Empty dashboard
- Not yet ready to upload

Test it:
fetch('/api/test/set-state', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ state: 'WELCOME' })
}).then(() => window.location.reload());
```

### State 3: PROFILE_COMPLETE (Default)
```
User profile complete, documents ready to upload
- 4 documents pending
- Upload buttons visible
- Progress: 0%

Test it:
fetch('/api/test/set-state', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ state: 'PROFILE_COMPLETE' })
}).then(() => window.location.reload());
```

### State 4: PENDING_REVIEW
```
All documents submitted, waiting for admin review
- Status: "Under Review"
- Notifications: "Documents received", "Under review"
- Progress: 100% submitted, 0% approved

Test it:
fetch('/api/test/set-state', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ state: 'PENDING_REVIEW' })
}).then(() => window.location.reload());
```

### State 5: APPROVED
```
Documents approved, passport issued
- Passport card displayed
- QR code visible
- Download/Print buttons enabled
- 3 approval notifications

Test it:
fetch('/api/test/set-state', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ state: 'APPROVED' })
}).then(() => window.location.reload());
```

### State 6: REJECTED
```
Document rejected, needs resubmission
- Red "Rejected" badge
- Rejection reason shown
- Can re-upload

Test it:
fetch('/api/test/set-state', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ state: 'REJECTED' })
}).then(() => window.location.reload());
```

---

## 📬 NOTIFICATIONS TESTING

### Notification Types

Each state has different notifications:

#### ZERO State
```
Notifications: EMPTY
```

#### WELCOME State
```
Notifications:
✅ Welcome - مرحباً بك في خدمة جواز السفر الرقمي المصري
```

#### PENDING_REVIEW State
```
Notifications:
✅ Documents Received - تم استقبال مستنداتك بنجاح
✅ Under Review - فريقنا يقوم بمراجعة مستنداتك
```

#### APPROVED State
```
Notifications:
✅ Documents Received - تم استقبال مستنداتك
✅ Under Review - جاري المراجعة
✅ Documents Approved - تمت الموافقة على جميع مستنداتك
✅ Passport Issued - تم إصدار جواز السفر: EP-2025-001234
✅ QR Code Generated - تم إنشاء رمز QR
```

#### REJECTED State
```
Notifications:
✅ Documents Received - تم استقبال مستنداتك
✅ Under Review - جاري المراجعة
✅ Document Rejected - صورة غير واضحة، يرجى إعادة التحميل
```

---

## 🧪 STEP-BY-STEP COMPLETE TEST SCENARIO

### Scenario: Complete User Journey from Registration to Passport

```
1. LOGIN
   └─ Email: a@a.a
      Password: Aa@12345678
      ✅ Redirected to Dashboard

2. INITIAL STATE (PROFILE_COMPLETE)
   └─ Dashboard shows:
      - Welcome message
      - 4 documents to upload (all pending)
      - Progress: 0%
      - Notifications: Empty or Welcome

3. UPLOAD DOCUMENTS
   └─ Click each document upload button
      - National ID: Click → Select file → Upload ✅
      - Birth Certificate: Click → Select file → Upload ✅
      - Vaccination Card: Click → Select file → Upload ✅
      - Police Clearance: Click → Select file → Upload ✅

4. STATE CHANGES TO PENDING_REVIEW
   └─ Dashboard now shows:
      - Status: "Under Review" (yellow badge)
      - Progress: 100% (all documents submitted)
      - Applications page shows submitted status
      - Notifications page shows 2 notifications

5. CHECK NOTIFICATIONS
   └─ Go to Notifications page
      - "Documents Received"
      - "Documents Under Review"

6. ADMIN APPROVES (Run API)
   └─ Open DevTools Console (F12)
      Copy-paste the approval command
      ✅ Applications approved

7. STATE CHANGES TO APPROVED
   └─ Page auto-reloads
      Dashboard now shows:
      - ✅ Passport Card: EP-2025-001234
      - ✅ QR Code displayed
      - ✅ Validity: 2034-01-25 (10 years)
      - ✅ Status: APPROVED (green)
      - ✅ Download, Print, Refresh buttons enabled

8. CHECK NOTIFICATIONS
   └─ Go to Notifications page
      - "Documents Approved"
      - "Passport Issued"
      - "QR Code Generated"

9. TEST WALLET PAGE
   └─ Click "Wallet" in navigation
      - Click "Passport" tab: Passport details displayed
      - Click "QR" tab: QR code details displayed

10. TEST APPLICATIONS PAGE
    └─ Click "Applications" in navigation
       - Your approved application listed
       - Status: "Approved"
       - All documents show "Approved"
```

---

## 🔑 API ENDPOINTS USED

### User APIs
```
POST   /api/auth/login                 → Login
GET    /api/me/profile                 → Get user profile
GET    /api/applications                → Get user applications
POST   /api/applications                → Create application
POST   /api/documents                   → Upload document
GET    /api/documents                   → Get documents
GET    /api/wallet/passport             → Get passport
GET    /api/wallet/qr                   → Get QR code
POST   /api/wallet/qr/refresh           → Refresh QR code
GET    /api/me/notifications            → Get notifications
```

### Admin APIs (For Testing)
```
GET    /api/admin/applications          → List applications
GET    /api/admin/applications/{id}     → Get application
PATCH  /api/admin/applications/{id}/approve   → Approve
PATCH  /api/admin/applications/{id}/reject    → Reject
PATCH  /api/admin/documents/{id}/verify       → Verify document
PATCH  /api/admin/documents/{id}/reject       → Reject document
```

### Test Control APIs (Development Only)
```
POST   /api/test/set-state              → Change test state
GET    /api/test/get-state              → Get current test state
```

---

## 📊 STATE TRANSITIONS

```
User Login
   ↓
PROFILE_COMPLETE (Default)
   ↓ (After upload)
PENDING_REVIEW
   ├─ (After admin approval)
   │  ↓
   │  APPROVED
   │
   └─ (After admin rejection)
      ↓
      REJECTED → Re-upload → PENDING_REVIEW
```

---

## 🎯 TESTING CHECKLIST

```
Login & Dashboard
☐ Login with a@a.a / Aa@12345678 works
☐ Redirected to dashboard
☐ User name displays correctly
☐ 4 document types visible
☐ All marked as "Pending"
☐ Progress shows 0%

Document Upload
☐ Can click upload button
☐ Can select file
☐ Upload progresses
☐ Status changes to "Submitted"
☐ Progress updates to 100%

Notifications (Under Review)
☐ "Documents Received" notification appears
☐ "Under Review" notification appears
☐ Both show correct text

Admin Approval
☐ Copy approval API call to console
☐ Call executes successfully
☐ Page reloads
☐ Dashboard shows passport
☐ QR code displays
☐ Download button enabled

Notifications (Approved)
☐ "Documents Approved" notification
☐ "Passport Issued" notification
☐ "QR Code Generated" notification

Wallet Tab
☐ Click "Wallet" in navigation
☐ Can click "Passport" tab
☐ Can click "QR" tab
☐ Both show correct data

Applications Page
☐ Click "Applications" in navigation
☐ Your application listed
☐ Status shows "Approved"
☐ All documents show "Approved"

Different States
☐ Can switch to ZERO state
☐ Dashboard shows empty
☐ Can switch to PENDING_REVIEW
☐ Status shows "Under Review"
☐ Can switch to APPROVED
☐ Shows passport & QR
```

---

## 💡 TIPS & TRICKS

### 1. Check Console Logs
```
Open DevTools: F12
Go to Console tab
Look for 🔵 [MOCK] messages
These show which mock endpoints are being called
```

### 2. Monitor Network
```
Open DevTools: F12
Go to Network tab
All requests should show status 200
No red errors
```

### 3. Check Current State
```
In DevTools Console:
fetch('/api/test/get-state')
  .then(r => r.json())
  .then(d => console.log('Current state:', d.state));
```

### 4. Fast State Switching
```
Save these as bookmarks in your browser:

ZERO: javascript:void(fetch('/api/test/set-state', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({state:'ZERO'})}).then(()=>window.location.reload()))

PROFILE_COMPLETE: javascript:void(fetch('/api/test/set-state', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({state:'PROFILE_COMPLETE'})}).then(()=>window.location.reload()))

APPROVED: javascript:void(fetch('/api/test/set-state', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({state:'APPROVED'})}).then(()=>window.location.reload()))
```

---

## 🔧 TROUBLESHOOTING

### Problem: Login doesn't work
```
✅ Check:
- Email: exactly "a@a.a"
- Password: exactly "Aa@12345678"
- Check console for error message
- Hard refresh: Ctrl+F5
```

### Problem: Documents don't upload
```
✅ Check:
- Make sure you're on Dashboard
- Progress shows 0%
- Status shows "Pending"
- Console shows 🔵 [MOCK] POST /api/documents
```

### Problem: Approval doesn't work
```
✅ Check:
- Copy API call exactly as shown
- Open DevTools Console (F12)
- Paste and run
- Check for error message
- Page should reload automatically
```

### Problem: Passport not showing after approval
```
✅ Check:
- State shows APPROVED (via /api/test/get-state)
- Refresh page manually
- Check Wallet tab
- Check if state got reset (might be PENDING_REVIEW)
```

---

## 📝 TEST NOTES

### Current Configuration
```
Environment: development
Mock Data: ENABLED
Interceptor: test.interceptor.ts
Test Credentials: a@a.a / Aa@12345678
Base URL: http://localhost:63407
Mock Delay: 500ms
```

### States Available
```
1. ZERO - New user, no data
2. WELCOME - Welcome notification
3. PROFILE_COMPLETE - Ready to upload (DEFAULT)
4. PENDING_REVIEW - Under review
5. APPROVED - Passport issued
6. REJECTED - Needs resubmission
```

---

**Ready to test? Start with Login using: a@a.a / Aa@12345678** 🚀

