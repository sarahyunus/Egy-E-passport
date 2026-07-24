# 🔗 ARCHITECTURE & WORKFLOW GUIDE

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                      ANGULAR APPLICATION                         │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              MAIN LAYOUT (Sidebar + Header)              │   │
│  │                                                            │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │   │
│  │  │  Dashboard   │  │   Wallet     │  │Application   │   │   │
│  │  │   Component  │  │  Component   │  │  Component   │   │   │
│  │  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘   │   │
│  │         │                 │                  │             │   │
│  └─────────┼─────────────────┼──────────────────┼─────────────┘   │
│            │                 │                  │                  │
│  ┌─────────▼─────────────────▼──────────────────▼─────────────┐   │
│  │                      SERVICES LAYER                         │   │
│  │                                                             │   │
│  │  ┌──────────────────┐       ┌──────────────────────┐      │   │
│  │  │  WalletService   │       │ ApplicationService   │      │   │
│  │  │  ─────────────   │       │ ──────────────────   │      │   │
│  │  │ • getWallet()    │       │ • createDraft()      │      │   │
│  │  │ • getPassport()  │       │ • submitApplication()│      │   │
│  │  │ • getQRCode()    │       │ • updatePersonalInfo │      │   │
│  │  │ • refreshQR()    │       │ • uploadDocument()   │      │   │
│  │  │ • downloadPDF()  │       │ • getApplicationStatus│     │   │
│  │  └────────┬─────────┘       └──────────┬───────────┘      │   │
│  └───────────┼───────────────────────────┼──────────────────┘   │
│              │                           │                       │
│  ┌───────────▼───────────────────────────▼──────────────────┐   │
│  │            HTTP CLIENT + INTERCEPTORS                    │   │
│  │                                                           │   │
│  │  ┌────────────────────────────────────────────────┐     │   │
│  │  │        Mock Interceptor (Development)          │     │   │
│  │  │  • Checks useMockData flag                      │     │   │
│  │  │  • Returns mock data with 500ms delay           │     │   │
│  │  │  • Supports 12 endpoints                        │     │   │
│  │  └────────────────────────────────────────────────┘     │   │
│  │                        ↓                                  │   │
│  │  ┌────────────────────────────────────────────────┐     │   │
│  │  │        Auth Interceptor (Always Active)       │     │   │
│  │  │  • Adds JWT token to headers                   │     │   │
│  │  │  • Handles SSR safely                          │     │   │
│  │  └────────────────────────────────────────────────┘     │   │
│  └───────────┬────────────────────────────────────────────┘    │
│              │                                                   │
│  ┌───────────▼────────────────────────────────────────────┐   │
│  │              API ENDPOINTS (Mock or Real)              │   │
│  │                                                         │   │
│  │  Wallet Endpoints:                                    │   │
│  │  • GET    /api/wallet                                 │   │
│  │  • GET    /api/wallet/passport                        │   │
│  │  • GET    /api/wallet/qr                              │   │
│  │  • POST   /api/wallet/qr/refresh                      │   │
│  │  • GET    /api/wallet/passport/pdf                    │   │
│  │                                                         │   │
│  │  Application Endpoints:                               │   │
│  │  • POST   /api/applications/draft                     │   │
│  │  • PUT    /api/applications/{id}/personal-info        │   │
│  │  • POST   /api/applications/{id}/documents            │   │
│  │  • POST   /api/applications/{id}/submit               │   │
│  │  • GET    /api/applications/{id}/status               │   │
│  │  • GET    /api/applications                           │   │
│  │  • GET    /api/applications/{id}                      │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

### Dashboard Loading Flow

```
User Navigates to Dashboard
            ↓
DashboardComponent.ngOnInit()
            ↓
        ┌───────────────────────────────┐
        │   Load Dashboard Data         │
        └───────┬───────────────────────┘
                ├─→ WalletService.getPassport()
                │   └─→ HTTP GET /api/wallet/passport
                │       └─→ Mock Interceptor
                │           └─→ Set passportData signal
                │
                ├─→ WalletService.getQRCode()
                │   └─→ HTTP GET /api/wallet/qr
                │       └─→ Mock Interceptor
                │           └─→ Set qrCodeData signal
                │
                └─→ ApplicationService.getAllApplications()
                    └─→ HTTP GET /api/applications
                        └─→ Mock Interceptor
                            └─→ Set applications signal
                                └─→ Load application status
                                    └─→ Set applicationStatus signal
                                        └─→ Set isLoading = false
                                            └─→ Render Dashboard
```

---

## Component Interaction Flow

```
┌──────────────────────────────────────────────────────────┐
│                   ROUTE NAVIGATION                        │
└──────────────────────────────────────────────────────────┘

/dashboard ──→ DashboardComponent
                    │
                    ├─→ Click "محفظتي"
                    │      └─→ /wallet ──→ WalletComponent
                    │              │
                    │              ├─→ Click "Wallet Tab"
                    │              │      └─→ Display balance
                    │              │
                    │              ├─→ Click "Passport Tab"
                    │              │      └─→ Display passport details
                    │              │
                    │              └─→ Click "QR Tab"
                    │                      └─→ Display QR code
                    │
                    ├─→ Click "طلباتي"
                    │      └─→ /applications ──→ ApplicationsComponent
                    │              │
                    │              ├─→ Filter applications
                    │              │      └─→ Filter results
                    │              │
                    │              ├─→ Search applications
                    │              │      └─→ Search results
                    │              │
                    │              ├─→ Click "View"
                    │              │      └─→ /applications/{id}
                    │              │
                    │              ├─→ Click "Edit"
                    │              │      └─→ Application form
                    │              │
                    │              └─→ Click "Create New"
                    │                      └─→ createDraft()
                    │                            └─→ /applications/{newId}
                    │
                    ├─→ Click "تحديث رمز QR"
                    │      └─→ WalletService.refreshQRCode()
                    │            └─→ HTTP POST /api/wallet/qr/refresh
                    │                  └─→ Update qrCodeData signal
                    │
                    ├─→ Click "تحميل PDF"
                    │      └─→ WalletService.downloadPassportPDF()
                    │            └─→ HTTP GET /api/wallet/passport/pdf
                    │                  └─→ Download file
                    │
                    └─→ Click "إنشاء طلب جديد"
                           └─→ ApplicationService.createDraft()
                                 └─→ HTTP POST /api/applications/draft
                                       └─→ Navigate to /applications/{id}
```

---

## State Management Flow

### Signals Usage Pattern

```
┌─────────────────────────────────────────┐
│         COMPONENT INITIALIZATION        │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│     Create Signals (with default values)│
│                                          │
│  userName = signal('');                 │
│  isLoading = signal(true);              │
│  passportData = signal(null);           │
│  errorMessage = signal('');             │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│        Component Renders (Signals)      │
│                                          │
│  ngOnInit() called                      │
│  loadDashboardData() called             │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│   HTTP Request (from Service)           │
│                                          │
│  Service.getData()                      │
│    .pipe(takeUntilDestroyed())          │
│    .subscribe({                         │
│      next: (data) => {                  │
│        signal.set(data) ← Updates      │
│      },                                 │
│      error: (err) => {                  │
│        errorSignal.set(err)             │
│      }                                  │
│    })                                   │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│   Signals Update Triggers Re-render     │
│                                          │
│   Component automatically detects       │
│   signal changes and re-renders         │
│   affected template sections            │
└─────────────────────────────────────────┘
              ↓
┌─────────────────────────────────────────┐
│      UI Updated (New Data Displayed)    │
│                                          │
│  Dashboard shows:                       │
│  - Passport info                        │
│  - QR code                              │
│  - Application status                   │
│  - Loading states disappear             │
└─────────────────────────────────────────┘
```

---

## Service Interaction Pattern

### HTTP Request Lifecycle

```
Component calls Service method
            ↓
Service.getWallet()
            ↓
this.http.get<IWallet>(url)
            ↓
┌─────────────────────────────────┐
│   Request goes through           │
│   Interceptor Chain              │
└────┬───────────────────────┬─────┘
     ↓                       ↓
1. Mock Interceptor      2. Auth Interceptor
   • Check useMockData       • Add JWT token
   • Return mock data        • Pass to next
   • (or pass through)       
     ↓                       ↓
   Return mock data       Pass to HTTP
     ↓                   (if mock disabled)
   Delay 500ms               ↓
     ↓                   Real API Call
   Observable<data>
            ↓
Component subscribes
            ↓
Signal gets updated
            ↓
Template re-renders
            ↓
UI Updated
```

---

## Mock Interceptor Logic

```
┌──────────────────────────────────┐
│  HTTP Request arrives            │
└────────┬─────────────────────────┘
         ↓
    Check: useMockData enabled?
         │
    ┌────┴────┐
    ↓         ↓
   YES       NO
    │        └─→ Pass to next interceptor (Auth)
    │             └─→ Real API call
    ↓
Check URL pattern
    │
    ├─→ /api/wallet? ──→ Return MOCK_WALLET
    ├─→ /api/wallet/passport? ──→ Return MOCK_PASSPORT
    ├─→ /api/wallet/qr? ──→ Return MOCK_QR_CODE
    ├─→ /api/wallet/qr/refresh? ──→ Return MOCK_QR_CODE
    ├─→ /api/wallet/passport/pdf? ──→ Return PDF_BLOB
    ├─→ /api/applications/draft? ──→ Return {id: string}
    ├─→ /api/applications/{id}/personal-info? ──→ Return IApplication
    ├─→ /api/applications/{id}/documents? ──→ Return IApplicationDocument
    ├─→ /api/applications/{id}/submit? ──→ Return IApplication
    ├─→ /api/applications/{id}/status? ──→ Return IApplicationStatus
    ├─→ /api/applications? ──→ Return IApplication[]
    │
    └─→ Unknown URL? ──→ Pass to next interceptor

All responses wrapped in:
of(mockData).pipe(delay(500))

Console.log: 🔵 [MOCK] {METHOD} {URL}
```

---

## Responsive Design Breakpoints

```
Desktop Layout (1200px+)
┌──────────────────────────────────────────┐
│  Sidebar    │      Main Content Area     │
│             │  ┌─────────┬──────┬──────┐ │
│             │  │ Card 1  │Card 2│Card 3│ │
│             │  └─────────┴──────┴──────┘ │
│             │  ┌────────────────────────┐ │
│             │  │      Large Section     │ │
│             │  └────────────────────────┘ │
└──────────────────────────────────────────┘

Tablet Layout (768px - 1199px)
┌────────────────────┐
│ Sidebar (Collapsible)
│──────────────────────
│  ┌──────┬──────┐
│  │Card 1│Card 2│
│  └──────┴──────┘
│  ┌──────┬──────┐
│  │Card 3│Card 4│
│  └──────┴──────┘

Mobile Layout (<768px)
┌──────────────────┐
│ Hamburger Menu   │
├──────────────────┤
│                  │
│  ┌────────────┐  │
│  │   Card 1   │  │
│  └────────────┘  │
│  ┌────────────┐  │
│  │   Card 2   │  │
│  └────────────┘  │
│  ┌────────────┐  │
│  │   Card 3   │  │
│  └────────────┘  │
│                  │
└──────────────────┘
```

---

## Error Handling Flow

```
HTTP Request
            ↓
Service.subscribe({
            ↓
    next: (data) → Signal.set(data)
    ↓
    error: (error) → {
        ├─→ console.error()
        ├─→ errorMessage.set()
        ├─→ Log to monitoring service
        └─→ User sees error notification
    }
})
            ↓
Component cleanup
            ↓
takeUntilDestroyed()
            ↓
Subscription cancelled when component destroyed
```

---

## Performance Optimizations

### 1. Signals (Reactive Programming)
```
Traditional: BehaviorSubject
problems:
- Manual unsubscribe required
- Boilerplate code
- Performance overhead

New: Signals
benefits:
- Fine-grained reactivity
- Automatic tracking
- Better performance
- Less boilerplate
```

### 2. Memory Leak Prevention
```
Without protection:
  constructor(private service: MyService) {
    this.service.data$.subscribe(...) ← Memory leak!
  }

With protection:
  constructor(private service: MyService) {
    private destroyRef = inject(DestroyRef);
    
    this.service.data$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(...) ← No leak!
  }
```

### 3. HTTP Optimization
```
Before:
- Multiple HTTP calls
- No error handling
- No timeouts
- No retries

After:
- Efficient service methods
- Error handling with toastr
- Timeout operators
- Retry logic with backoff
- HTTP client pooling
```

### 4. Lazy Loading Routes
```
Components loaded only when accessed:

/dashboard → Load DashboardComponent
/wallet → Load WalletComponent
/applications → Load ApplicationsComponent

Benefits:
- Smaller initial bundle
- Faster app startup
- Memory efficient
```

---

## Testing Flow

```
Unit Tests
    ↓
┌─────────────────────────────────┐
│ Service Tests                   │
│ ├─ HTTP calls work              │
│ ├─ Methods return correct data   │
│ └─ Error handling works          │
└─────────────────────────────────┘
    ↓
┌─────────────────────────────────┐
│ Component Tests                 │
│ ├─ Component creates             │
│ ├─ Signals initialize correctly  │
│ ├─ Methods execute properly      │
│ └─ Templates render correctly    │
└─────────────────────────────────┘
    ↓
E2E Tests
    ↓
User navigates through app
    ↓
All features work correctly
```

---

## Deployment Flow

```
Development (useMockData: true)
    ↓ (Test with real backend)
Staging (useMockData: false, staging API)
    ↓ (Final testing)
Production (useMockData: false, production API)
    ↓
Users access the app
    ↓
Real API calls
    ↓
Real data displayed
```

---

## Summary of Architecture Benefits

✅ **Modular Design** - Each component handles one feature
✅ **Service Layer** - Centralized API communication
✅ **Reactive** - Signals automatically trigger updates
✅ **Type-Safe** - Full TypeScript interfaces
✅ **Memory-Efficient** - No memory leaks
✅ **Performant** - Lazy loading & optimizations
✅ **Testable** - Services and components independently testable
✅ **Maintainable** - Clear structure and patterns
✅ **Scalable** - Easy to add new features
✅ **Responsive** - Works on all devices

---

## Quick Reference Commands

```bash
# Start development server
npm start

# Run tests
npm test

# Build for production
npm run build

# Lint code
npm run lint

# Format code
npm run format
```

---

## Next Steps for Development

1. Create Application Form Component
2. Create Application Detail Component
3. Implement Document Upload Feature
4. Add Payment Integration
5. Create Admin Dashboard
6. Add Notifications Service
7. Implement Real-Time Updates (WebSocket)
8. Add Analytics Tracking
9. Implement Advanced Filtering
10. Add Export Functionality

---

**Architecture designed for scalability and maintainability! 🚀**
