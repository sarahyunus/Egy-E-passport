# 📱 Implementation Guide - New Components & Features

## 🎯 Overview

This guide covers all the newly created components, services, and features for the Egy E-Passport application.

### ✅ What Was Created

1. **Dashboard Component** - Main homepage showing overview
2. **Wallet Component** - Manages passport, QR code, and wallet
3. **Applications Component** - List and manage applications
4. **Wallet Service** - API calls for wallet/passport
5. **Application Service** - API calls for applications
6. **Routing Updates** - New routes for all features

---

## 📂 Project Structure

```
src/app/
├── pages/
│   └── dashboard/
│       ├── dashboard.component.ts
│       ├── dashboard.component.html
│       └── dashboard.component.css
│
├── features/
│   ├── wallet/
│   │   ├── services/
│   │   │   └── wallet.service.ts
│   │   ├── wallet.component.ts
│   │   ├── wallet.component.html
│   │   └── wallet.component.css
│   │
│   └── applications/
│       ├── services/
│       │   └── application.service.ts
│       ├── applications.component.ts
│       ├── applications.component.html
│       └── applications.component.css
│
└── app.routes.ts (UPDATED)
```

---

## 🏠 Dashboard Component

### Purpose
Main homepage showing user's passport status, application progress, and quick actions.

### Location
`src/app/pages/dashboard/dashboard.component.ts`

### Features
- ✅ User greeting with personalized message
- ✅ Digital passport card display
- ✅ QR code display with refresh functionality
- ✅ Application status with progress bar
- ✅ Required documents section
- ✅ Quick action buttons
- ✅ Loading states and error handling

### Code Example

```typescript
import { Component, OnInit, inject, signal, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { WalletService } from '../wallet/services/wallet.service';
import { ApplicationService } from '../applications/services/application.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private walletService = inject(WalletService);
  private applicationService = inject(ApplicationService);
  
  passport = signal<IPassport | null>(null);
  qrCode = signal<IQRCode | null>(null);
  
  ngOnInit(): void {
    this.loadDashboardData();
  }
  
  loadDashboardData(): void {
    this.walletService.getPassport().subscribe(passport => {
      this.passport.set(passport);
    });
  }
}
```

### Signals Used
```typescript
userName = signal<string>('أحمد محمد علي');
isLoading = signal<boolean>(true);
passportData = signal<IPassport | null>(null);
qrCodeData = signal<IQRCode | null>(null);
applicationStatus = signal<IApplicationStatus | null>(null);
applications = signal<IApplication[]>([]);
errorMessage = signal<string>('');
```

### Key Methods
- `loadDashboardData()` - Load all dashboard data
- `refreshQRCode()` - Refresh the QR code
- `downloadPassportPDF()` - Download PDF
- `viewApplications()` - Navigate to applications
- `createNewApplication()` - Create new draft

### Styling
- Modern gradient background
- Card-based layout
- Responsive grid design
- Interactive hover effects
- Status color coding

---

## 💼 Wallet Service

### Purpose
Handles all wallet and passport-related API calls.

### Location
`src/app/features/wallet/services/wallet.service.ts`

### Interfaces

```typescript
export interface IWallet {
  id: string;
  balance: number;
  status: string;
  lastUpdated: string;
}

export interface IPassport {
  number: string;
  issuedDate: string;
  expiryDate: string;
  status: string;
  name: string;
  nationalId: string;
}

export interface IQRCode {
  code: string;
  image: string;
  expiryDate: string;
  issuedDate: string;
}
```

### API Methods

```typescript
// Get wallet information
getWallet(): Observable<IWallet>

// Get passport details
getPassport(): Observable<IPassport>

// Get QR code
getQRCode(): Observable<IQRCode>

// Refresh QR code
refreshQRCode(): Observable<IQRCode>

// Download passport PDF as blob
getPassportPDF(): Observable<Blob>

// Download and save PDF file
downloadPassportPDF(): void
```

### Mock Data Endpoints
```
✅ GET /api/wallet
✅ GET /api/wallet/passport
✅ GET /api/wallet/qr
✅ POST /api/wallet/qr/refresh
✅ GET /api/wallet/passport/pdf
```

### Usage Example

```typescript
import { Component, inject, OnInit } from '@angular/core';
import { WalletService } from './services/wallet.service';

export class MyComponent {
  walletService = inject(WalletService);
  
  ngOnInit() {
    // Get passport details
    this.walletService.getPassport().subscribe(passport => {
      console.log('Passport:', passport);
    });
  }
}
```

---

## 💳 Wallet Component

### Purpose
Display wallet balance, passport details, and QR code management.

### Location
`src/app/features/wallet/wallet.component.ts`

### Features
- ✅ Tab navigation (Wallet / Passport / QR)
- ✅ Wallet balance display
- ✅ Passport details with validity check
- ✅ QR code display and refresh
- ✅ PDF download functionality
- ✅ Expiry warnings

### Tab Sections

#### 1. Wallet Tab
- Display balance
- Wallet ID
- Last update date
- Action buttons (Add funds, Withdraw, View history)

#### 2. Passport Tab
- Passport number
- National ID
- Issued/Expiry dates
- Remaining validity days
- Expiry warning alerts
- Download/Print/Renew buttons

#### 3. QR Code Tab
- QR code image display
- Issue/Expiry dates
- QR code value
- Refresh/Save/Copy buttons

### Signals

```typescript
walletData = signal<IWallet | null>(null);
passportData = signal<IPassport | null>(null);
qrCodeData = signal<IQRCode | null>(null);
isLoading = signal<boolean>(true);
isRefreshingQR = signal<boolean>(false);
errorMessage = signal<string>('');
activeTab = signal<'wallet' | 'passport' | 'qr'>('wallet');
```

### Key Methods

```typescript
loadWalletData(): void
refreshQRCode(): void
downloadPassportPDF(): void
switchTab(tab: 'wallet' | 'passport' | 'qr'): void
getPassportValidityDays(): number
isPassportExpiringSoon(): boolean
isPassportExpired(): boolean
```

### Styling
- Tab navigation with active states
- Color-coded sections
- Gradient backgrounds
- Responsive grid layout
- Validity warning styles

---

## 📋 Application Service

### Purpose
Handles all application-related API calls for visa/passport requests.

### Location
`src/app/features/applications/services/application.service.ts`

### Interfaces

```typescript
export interface IApplicationStatus {
  id: string;
  status: 'draft' | 'under-review' | 'approved' | 'rejected' | 'submitted';
  progress: number;
  completedSteps: string[];
  currentStep: string;
  estimatedCompletion: string;
  createdAt: string;
  updatedAt: string;
}

export interface IPersonalInfo {
  nationalId: string;
  governorate: string;
  address: string;
  nationality: string;
  placeOfBirth: string;
  profilePhotoUrl: string;
}

export interface IApplicationDocument {
  id: string;
  type: string;
  fileName: string;
  uploadedAt: string;
  status: 'pending' | 'verified' | 'rejected';
}

export interface IApplication {
  id: string;
  status: 'draft' | 'under-review' | 'approved' | 'rejected' | 'submitted';
  personalInfo: IPersonalInfo;
  documents: IApplicationDocument[];
  createdAt: string;
  updatedAt: string;
  submittedAt?: string;
}
```

### API Methods

```typescript
// Create a new draft application
createDraft(): Observable<{ id: string }>

// Update personal information
updatePersonalInfo(appId: string, info: IPersonalInfo): Observable<IApplication>

// Upload document
uploadDocument(appId: string, docType: string, file: File): Observable<IApplicationDocument>

// Submit application
submitApplication(appId: string): Observable<IApplication>

// Get application status
getApplicationStatus(appId: string): Observable<IApplicationStatus>

// Get all applications
getAllApplications(): Observable<IApplication[]>

// Get single application
getApplication(appId: string): Observable<IApplication>
```

### Mock Data Endpoints
```
✅ POST /api/applications/draft
✅ PUT /api/applications/{id}/personal-info
✅ POST /api/applications/{id}/documents
✅ POST /api/applications/{id}/submit
✅ GET /api/applications/{id}/status
✅ GET /api/applications
```

### Usage Example

```typescript
import { Component, inject } from '@angular/core';
import { ApplicationService } from './services/application.service';

export class MyComponent {
  appService = inject(ApplicationService);
  
  createNewApp() {
    this.appService.createDraft().subscribe(response => {
      console.log('New application ID:', response.id);
    });
  }
  
  uploadDoc(appId: string, file: File) {
    this.appService.uploadDocument(appId, 'birth-certificate', file)
      .subscribe(doc => {
        console.log('Document uploaded:', doc);
      });
  }
}
```

---

## 📱 Applications Component (List View)

### Purpose
Display list of all applications with filters and search.

### Location
`src/app/features/applications/applications.component.ts`

### Features
- ✅ List all user applications
- ✅ Filter by status (draft, submitted, approved, rejected)
- ✅ Search functionality
- ✅ Application status display
- ✅ Document progress tracking
- ✅ Quick action buttons
- ✅ Empty state handling

### Application Card Shows
- Application ID (first 8 chars)
- Status badge with icon
- Personal info preview
- Document upload progress
- Creation/submission dates
- Action buttons (View, Edit, Delete)

### Signals

```typescript
applications = signal<IApplication[]>([]);
isLoading = signal<boolean>(true);
errorMessage = signal<string>('');
filterStatus = signal<string>('all');
searchQuery = signal<string>('');
```

### Status Colors
```
draft → Gray (#95a5a6)
submitted → Blue (#3498db)
under-review → Orange (#f39c12)
approved → Green (#27ae60)
rejected → Red (#e74c3c)
```

### Key Methods

```typescript
loadApplications(): void
createNewApplication(): void
viewApplication(appId: string): void
editApplication(appId: string): void
deleteApplication(appId: string): void
getStatusBadgeClass(status: string): string
getStatusIcon(status: string): string
getStatusArabic(status: string): string
getFormattedDate(date: string): string
getDocumentCount(app: IApplication): number
getCompletedDocuments(app: IApplication): number
```

### Styling
- Card grid layout
- Filter bar with search
- Status badge colors
- Progress bars
- Hover effects
- Responsive design

---

## 🚀 Updated Routing

### New Routes Added

```typescript
{
  path: 'dashboard',
  loadComponent: () => import('./pages/dashboard/dashboard.component'),
  title: 'Dashboard | Egy E-Passport',
}

{
  path: 'wallet',
  loadComponent: () => import('./features/wallet/wallet.component'),
  title: 'Wallet | Egy E-Passport',
}

{
  path: 'applications',
  loadComponent: () => import('./features/applications/applications.component'),
  title: 'Applications | Egy E-Passport',
}

{
  path: 'applications/:id',
  loadComponent: () => import('./features/applications/applications.component'),
  title: 'Application Details | Egy E-Passport',
}
```

### Default Route
```typescript
path: '',
redirectTo: 'dashboard',
pathMatch: 'full',
```

### Navigation
```typescript
// From any component:
import { Router } from '@angular/router';

constructor(private router: Router) {}

navigateToDashboard() {
  this.router.navigate(['/dashboard']);
}

navigateToWallet() {
  this.router.navigate(['/wallet']);
}

navigateToApplications() {
  this.router.navigate(['/applications']);
}

viewApplicationDetails(appId: string) {
  this.router.navigate(['/applications', appId]);
}
```

---

## 🎨 Design Patterns Used

### 1. **Signals for State Management**
```typescript
// Modern Angular signals instead of BehaviorSubject
userData = signal<IUser | null>(null);
isLoading = signal(true);

// Computed values
userName = computed(() => this.userData()?.name || '');
```

### 2. **Dependency Injection**
```typescript
constructor(
  private service = inject(MyService)
) {}
```

### 3. **Memory Leak Prevention**
```typescript
// Using takeUntilDestroyed to prevent memory leaks
subscription$.pipe(
  takeUntilDestroyed(this.destroyRef)
).subscribe(...);
```

### 4. **Standalone Components**
```typescript
@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  ...
})
```

### 5. **Error Handling**
```typescript
this.service.getData().subscribe({
  next: (data) => { /* success */ },
  error: (error) => { /* handle error */ }
});
```

---

## 📊 Mock Data

All endpoints return realistic mock data:

### Wallet Mock Data
```typescript
MOCK_WALLET = {
  id: 'wallet-123',
  balance: 5000,
  status: 'active',
  lastUpdated: '2024-01-15T10:30:00Z'
}

MOCK_PASSPORT = {
  number: 'EP-2025-0058247',
  issuedDate: '2020-01-15',
  expiryDate: '2025-01-15',
  status: 'valid',
  name: 'أحمد محمد علي',
  nationalId: '12345678901234'
}

MOCK_QR_CODE = {
  code: 'QR-CODE-1234567890',
  image: 'base64-encoded-image',
  issuedDate: '2024-01-15',
  expiryDate: '2024-07-15'
}
```

### Applications Mock Data
```typescript
MOCK_APPLICATION = {
  id: 'app-123',
  status: 'draft',
  personalInfo: { /* ... */ },
  documents: [],
  createdAt: '2024-01-15T10:30:00Z'
}

MOCK_APPLICATION_STATUS = {
  id: 'app-123',
  status: 'under-review',
  progress: 50,
  completedSteps: ['personal-info', 'documents'],
  currentStep: 'verification',
  estimatedCompletion: '2024-02-15'
}
```

---

## 🔧 Configuration

### Environment Variables
```typescript
// src/environments/environment.development.ts
export const environment = {
  baseApiUrl: 'https://egypassport.runasp.net',
  useMockData: true,      // ✅ Enable mocking
  mockDelay: 500          // Simulate network delay
};

// src/environments/environment.ts
export const environment = {
  baseApiUrl: 'https://egypassport.runasp.net',
  useMockData: false,     // ✅ Disable mocking in production
  mockDelay: 500
};
```

### Switching Between Real & Mock APIs
```typescript
// To use real API:
useMockData: false

// To use mock API:
useMockData: true
```

---

## 🧪 Testing

### Unit Testing Example

```typescript
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { WalletService } from './wallet.service';

describe('WalletService', () => {
  let service: WalletService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(WalletService);
  });

  it('should fetch wallet data', (done) => {
    service.getWallet().subscribe(wallet => {
      expect(wallet).toBeDefined();
      done();
    });
  });
});
```

---

## 📱 Responsive Design

All components are fully responsive:

### Breakpoints
- **Desktop**: 1200px+ (full grid layout)
- **Tablet**: 768px-1199px (modified grid)
- **Mobile**: <768px (single column)
- **Small Mobile**: <480px (optimized for small screens)

### CSS Media Queries
```css
@media (max-width: 768px) {
  /* Tablet styles */
}

@media (max-width: 480px) {
  /* Mobile styles */
}
```

---

## 🎯 Next Steps

1. **Test the components:**
   ```bash
   npm start
   ng serve
   ```

2. **Navigate to routes:**
   - Dashboard: `http://localhost:4200/dashboard`
   - Wallet: `http://localhost:4200/wallet`
   - Applications: `http://localhost:4200/applications`

3. **Check mock data:**
   - Open Console (F12)
   - Look for 🔵 [MOCK] logs
   - Verify data is loading

4. **Connect real API:**
   - Update `environment.ts`
   - Change `useMockData` to `false`
   - API calls will use real endpoints

5. **Add more features:**
   - Application form component
   - Application detail component
   - Document upload feature
   - Payment integration

---

## 📞 Support

If you face any issues:

1. Check console (F12) for errors
2. Verify mock data is enabled
3. Check network tab for API calls
4. Review `PROJECT_SPECIFIC_ISSUES.md` for common problems

---

**✅ All components are ready to use! Happy coding! 🚀**
