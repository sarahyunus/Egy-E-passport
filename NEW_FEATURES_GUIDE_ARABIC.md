# دليل الـ APIs والـ Features الجديدة 📱

## الميزات الجديدة التي ستضيفها

```
✅ Dashboard (موجود)
✅ My Applications (موجود)

🆕 نريد إضافة:
├── Wallet (المحفظة الرقمية)
│   ├── QR Code (عرض رمز QR)
│   ├── Refresh QR (تحديث رمز QR)
│   ├── Passport PDF (تحميل جواز السفر)
│   └── View Passport (عرض البيانات)
│
├── Applications (الطلبات)
│   ├── List Applications (قائمة الطلبات)
│   ├── Application Details (تفاصيل الطلب)
│   ├── Submit Application (إرسال طلب جديد)
│   ├── Application Status (حالة الطلب)
│   └── Personal Info (بيانات شخصية)
```

---

## الجزء الأول: شرح الـ APIs

### 📡 **Wallet APIs** (المحفظة الرقمية)

#### 1️⃣ `GET /api/wallet`
**الدور:** الحصول على بيانات المحفظة
```typescript
// طلب:
GET /api/wallet

// رد (response):
{
  id: "wallet-123",
  balance: 5000,
  status: "active",
  createdAt: "2024-01-01"
}

// في الـ Component:
constructor(private walletService: WalletService) {}

ngOnInit() {
  this.walletService.getWallet().subscribe(wallet => {
    console.log(wallet.balance); // 5000
  });
}
```

---

#### 2️⃣ `GET /api/wallet/passport`
**الدور:** الحصول على بيانات جواز السفر من المحفظة
```typescript
// طلب:
GET /api/wallet/passport

// رد (response):
{
  id: "passport-123",
  number: "A12345678",
  issuedDate: "2024-01-01",
  expiryDate: "2034-01-01",
  status: "valid",
  profilePhoto: "https://..."
}

// في الـ Component:
constructor(private walletService: WalletService) {}

ngOnInit() {
  this.walletService.getPassport().subscribe(passport => {
    this.passportNumber = passport.number;
    this.expiryDate = passport.expiryDate;
  });
}
```

---

#### 3️⃣ `GET /api/wallet/qr`
**الدور:** الحصول على رمز QR الحالي
```typescript
// طلب:
GET /api/wallet/qr

// رد (response):
{
  qrCode: "data:image/png;base64,iVBORw0KGgo...",
  expiryDate: "2024-12-31",
  refreshedAt: "2024-01-15"
}

// في الـ Component:
ngOnInit() {
  this.walletService.getQRCode().subscribe(qr => {
    this.qrCodeImage = qr.qrCode; // صورة QR لعرضها
  });
}
```

---

#### 4️⃣ `POST /api/wallet/qr/refresh`
**الدور:** تحديث رمز QR (إنشاء QR جديد)
```typescript
// طلب:
POST /api/wallet/qr/refresh

// رد (response):
{
  qrCode: "data:image/png;base64,iVBORw0KGgo...",
  message: "تم تحديث رمز QR بنجاح"
}

// في الـ Component:
refreshQR() {
  this.walletService.refreshQR().subscribe(newQR => {
    this.qrCodeImage = newQR.qrCode;
    this.toastr.success('تم تحديث رمز QR');
  });
}
```

---

#### 5️⃣ `GET /api/wallet/passport/pdf`
**الدور:** تحميل جواز السفر كـ PDF
```typescript
// طلب:
GET /api/wallet/passport/pdf

// رد (response):
ملف PDF (document.pdf)

// في الـ Component:
downloadPassportPDF() {
  this.walletService.getPassportPDF().subscribe((blob: Blob) => {
    // إنشاء رابط تحميل
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'passport.pdf';
    a.click();
    window.URL.revokeObjectURL(url);
  });
}
```

---

### 📡 **Applications APIs** (الطلبات)

#### 1️⃣ `POST /api/applications/draft`
**الدور:** إنشاء طلب جديد (مسودة)
```typescript
// طلب:
POST /api/applications/draft
Content-Type: application/json

{} // بدون معاملات

// رد (response):
{
  id: "app-123",
  status: "draft",
  createdAt: "2024-01-15"
}

// في الـ Component:
createDraftApplication() {
  this.applicationService.createDraft().subscribe(app => {
    this.applicationId = app.id;
    this.router.navigate(['/applications', app.id]);
  });
}
```

---

#### 2️⃣ `PUT /api/applications/{id}/personal-info`
**الدور:** تحديث البيانات الشخصية للطلب
```typescript
// طلب:
PUT /api/applications/app-123/personal-info
Content-Type: application/json

{
  "nationalId": "30001011234567",
  "governorate": "القاهرة",
  "address": "شارع النيل، القاهرة",
  "nationality": "مصري",
  "placeOfBirth": "القاهرة",
  "profilePhotoUrl": "https://..."
}

// رد (response):
{
  id: "app-123",
  personalInfo: { /* البيانات المحدثة */ },
  updatedAt: "2024-01-15"
}

// في الـ Component:
updatePersonalInfo(data: PersonalInfo) {
  this.applicationService
    .updatePersonalInfo(this.applicationId, data)
    .subscribe(response => {
      this.toastr.success('تم حفظ البيانات');
    });
}
```

---

#### 3️⃣ `POST /api/applications/{id}/documents`
**الدور:** تحميل مستندات الطلب
```typescript
// طلب:
POST /api/applications/app-123/documents
Content-Type: multipart/form-data

[
  DocumentType: "passport"
  File: <file object>
]

// رد (response):
{
  documentId: "doc-123",
  documentType: "passport",
  uploadedAt: "2024-01-15"
}

// في الـ Component:
uploadDocument(file: File, type: string) {
  const formData = new FormData();
  formData.append('DocumentType', type);
  formData.append('File', file);

  this.applicationService
    .uploadDocument(this.applicationId, formData)
    .subscribe(response => {
      this.toastr.success('تم تحميل المستند');
    });
}
```

---

#### 4️⃣ `POST /api/applications/{id}/submit`
**الدور:** إرسال الطلب (تحويل من مسودة إلى طلب رسمي)
```typescript
// طلب:
POST /api/applications/app-123/submit
Content-Type: application/json

{} // بدون معاملات

// رد (response):
{
  id: "app-123",
  status: "submitted",
  submittedAt: "2024-01-15",
  referenceNumber: "REF-123456"
}

// في الـ Component:
submitApplication() {
  this.applicationService.submitApplication(this.applicationId)
    .subscribe(response => {
      this.toastr.success('تم إرسال الطلب بنجاح');
      this.referenceNumber = response.referenceNumber;
    });
}
```

---

#### 5️⃣ `GET /api/applications/{id}/status`
**الدور:** معرفة حالة الطلب
```typescript
// طلب:
GET /api/applications/app-123/status

// رد (response):
{
  applicationId: "app-123",
  status: "under-review", // الحالات: draft, submitted, under-review, approved, rejected
  stage: "document-verification",
  progress: 50,
  estimatedCompletion: "2024-02-15",
  notes: "جاري مراجعة المستندات"
}

// في الـ Component:
getApplicationStatus() {
  this.applicationService.getStatus(this.applicationId)
    .subscribe(status => {
      this.status = status.status;
      this.progress = status.progress;
      this.estimatedDate = status.estimatedCompletion;
    });
}
```

---

## الجزء الثاني: إنشاء الخدمات (Services)

### خطوة 1: إنشاء ملف الخدمة

```bash
# المسار:
src/app/features/wallet/services/wallet.service.ts
src/app/features/applications/services/application.service.ts
```

### خطوة 2: تعريف الأنواع (Models)

```typescript
// src/app/shared/models/wallet.model.ts
export interface Wallet {
  id: string;
  balance: number;
  status: 'active' | 'inactive';
  createdAt: Date;
}

export interface Passport {
  id: string;
  number: string;
  issuedDate: Date;
  expiryDate: Date;
  status: 'valid' | 'expired' | 'pending';
  profilePhoto: string;
}

export interface QRCode {
  qrCode: string;
  expiryDate: Date;
  refreshedAt: Date;
}

// src/app/shared/models/application.model.ts
export interface Application {
  id: string;
  status: 'draft' | 'submitted' | 'under-review' | 'approved' | 'rejected';
  personalInfo?: PersonalInfo;
  documents?: Document[];
  createdAt: Date;
}

export interface PersonalInfo {
  nationalId: string;
  governorate: string;
  address: string;
  nationality: string;
  placeOfBirth: string;
  profilePhotoUrl: string;
}

export interface ApplicationStatus {
  applicationId: string;
  status: string;
  stage: string;
  progress: number;
  estimatedCompletion: Date;
  notes: string;
}
```

### خطوة 3: إنشاء الخدمة

```typescript
// src/app/features/wallet/services/wallet.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Wallet, Passport, QRCode } from '../../../shared/models/wallet.model';

@Injectable({ providedIn: 'root' })
export class WalletService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.baseApiUrl}/api/wallet`;

  // الحصول على بيانات المحفظة
  getWallet(): Observable<Wallet> {
    return this.http.get<Wallet>(this.baseUrl);
  }

  // الحصول على بيانات جواز السفر
  getPassport(): Observable<Passport> {
    return this.http.get<Passport>(`${this.baseUrl}/passport`);
  }

  // الحصول على رمز QR
  getQRCode(): Observable<QRCode> {
    return this.http.get<QRCode>(`${this.baseUrl}/qr`);
  }

  // تحديث رمز QR
  refreshQR(): Observable<QRCode> {
    return this.http.post<QRCode>(`${this.baseUrl}/qr/refresh`, {});
  }

  // تحميل الـ PDF
  getPassportPDF(): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/passport/pdf`, {
      responseType: 'blob'
    });
  }
}
```

```typescript
// src/app/features/applications/services/application.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Application, PersonalInfo, ApplicationStatus } from '../../../shared/models/application.model';

@Injectable({ providedIn: 'root' })
export class ApplicationService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.baseApiUrl}/api/applications`;

  // إنشاء مسودة طلب
  createDraft(): Observable<Application> {
    return this.http.post<Application>(`${this.baseUrl}/draft`, {});
  }

  // تحديث البيانات الشخصية
  updatePersonalInfo(id: string, data: PersonalInfo): Observable<Application> {
    return this.http.put<Application>(
      `${this.baseUrl}/${id}/personal-info`,
      data
    );
  }

  // تحميل مستند
  uploadDocument(id: string, formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/${id}/documents`, formData);
  }

  // إرسال الطلب
  submitApplication(id: string): Observable<Application> {
    return this.http.post<Application>(`${this.baseUrl}/${id}/submit`, {});
  }

  // معرفة حالة الطلب
  getApplicationStatus(id: string): Observable<ApplicationStatus> {
    return this.http.get<ApplicationStatus>(`${this.baseUrl}/${id}/status`);
  }
}
```

---

## الجزء الثالث: إنشاء المكونات (Components)

### 📱 **Wallet Component**

```typescript
// src/app/features/wallet/wallet.component.ts
import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WalletService } from './services/wallet.service';
import { Wallet, Passport, QRCode } from '../../shared/models/wallet.model';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wallet.component.html',
  styleUrl: './wallet.component.css',
})
export class WalletComponent implements OnInit {
  private walletService = inject(WalletService);
  private toastr = inject(ToastrService);

  wallet = signal<Wallet | null>(null);
  passport = signal<Passport | null>(null);
  qrCode = signal<QRCode | null>(null);
  loading = signal(false);
  error = signal<string | null>(null);

  ngOnInit() {
    this.loadWalletData();
  }

  loadWalletData() {
    this.loading.set(true);
    
    // تحميل البيانات
    this.walletService.getWallet().subscribe({
      next: (wallet) => this.wallet.set(wallet),
      error: () => this.error.set('خطأ في تحميل المحفظة')
    });

    this.walletService.getPassport().subscribe({
      next: (passport) => this.passport.set(passport),
      error: () => this.error.set('خطأ في تحميل جواز السفر')
    });

    this.walletService.getQRCode().subscribe({
      next: (qr) => this.qrCode.set(qr),
      error: () => this.error.set('خطأ في تحميل QR')
    });

    this.loading.set(false);
  }

  refreshQRCode() {
    this.walletService.refreshQR().subscribe({
      next: (newQR) => {
        this.qrCode.set(newQR);
        this.toastr.success('تم تحديث رمز QR بنجاح');
      },
      error: () => this.toastr.error('خطأ في تحديث QR')
    });
  }

  downloadPassportPDF() {
    this.walletService.getPassportPDF().subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'passport.pdf';
        a.click();
        window.URL.revokeObjectURL(url);
        this.toastr.success('تم تحميل جواز السفر');
      },
      error: () => this.toastr.error('خطأ في تحميل الملف')
    });
  }
}
```

### Template

```html
<!-- src/app/features/wallet/wallet.component.html -->
<div class="container mt-4">
  <h1>محفظتي الرقمية</h1>

  <!-- جواز السفر -->
  <div class="card mb-4">
    <div class="card-header">
      <h3>جواز السفر</h3>
    </div>
    <div class="card-body" *ngIf="passport(); else loadingPassport">
      <p>الرقم: {{ passport().number }}</p>
      <p>تاريخ الانتهاء: {{ passport().expiryDate | date }}</p>
      <p>الحالة: 
        <span class="badge" [ngClass]="{
          'bg-success': passport().status === 'valid',
          'bg-danger': passport().status === 'expired'
        }">
          {{ passport().status }}
        </span>
      </p>
      <button class="btn btn-primary" (click)="downloadPassportPDF()">
        تحميل الـ PDF
      </button>
    </div>
    <ng-template #loadingPassport>
      <div class="spinner-border"></div>
    </ng-template>
  </div>

  <!-- رمز QR -->
  <div class="card mb-4">
    <div class="card-header">
      <h3>رمز QR</h3>
    </div>
    <div class="card-body" *ngIf="qrCode(); else loadingQR">
      <img [src]="qrCode().qrCode" alt="QR Code" style="max-width: 300px;">
      <button class="btn btn-warning mt-2" (click)="refreshQRCode()">
        تحديث رمز QR
      </button>
    </div>
    <ng-template #loadingQR>
      <div class="spinner-border"></div>
    </ng-template>
  </div>
</div>
```

---

### 📋 **Applications Component**

```typescript
// src/app/features/applications/applications.component.ts
import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApplicationService } from './services/application.service';
import { Application } from '../../shared/models/application.model';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './applications.component.html',
  styleUrl: './applications.component.css',
})
export class ApplicationsComponent implements OnInit {
  private applicationService = inject(ApplicationService);
  private toastr = inject(ToastrService);
  private router = inject(Router);

  applications = signal<Application[]>([]);
  loading = signal(false);

  ngOnInit() {
    this.loadApplications();
  }

  loadApplications() {
    this.loading.set(true);
    // سيتم إضافة الـ GET endpoint لاحقاً
    this.loading.set(false);
  }

  createNewApplication() {
    this.applicationService.createDraft().subscribe({
      next: (app) => {
        this.toastr.success('تم إنشاء طلب جديد');
        this.router.navigate(['/applications', app.id]);
      },
      error: () => this.toastr.error('خطأ في إنشاء الطلب')
    });
  }
}
```

---

## الجزء الرابع: إضافة إلى Routes

```typescript
// src/app/app.routes.ts
export const routes: Routes = [
  // ... المسارات الموجودة

  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout.component')
      .then(m => m.MainLayoutComponent),
    children: [
      {
        path: 'wallet',
        loadComponent: () => import('./features/wallet/wallet.component')
          .then(m => m.WalletComponent),
        title: 'محفظتي',
      },
      {
        path: 'applications',
        loadComponent: () => import('./features/applications/applications.component')
          .then(m => m.ApplicationsComponent),
        title: 'طلباتي',
      },
      // ... المسارات الأخرى
    ]
  }
];
```

---

## الخلاصة: خطوات التطوير

```
1️⃣ إنشاء ملفات الأنواع (models)
   └─ wallet.model.ts
   └─ application.model.ts

2️⃣ إنشاء ملفات الخدمات (services)
   └─ wallet.service.ts
   └─ application.service.ts

3️⃣ إضافة البيانات الوهمية
   └─ mock-wallet.data.ts
   └─ mock-applications.data.ts

4️⃣ إضافة Interceptor للـ APIs الجديدة
   └─ تحديث mock.interceptor.ts

5️⃣ إنشاء المكونات (components)
   └─ wallet.component.ts
   └─ applications.component.ts

6️⃣ إنشاء Templates
   └─ wallet.component.html
   └─ applications.component.html

7️⃣ إضافة Routes
   └─ تحديث app.routes.ts

8️⃣ تحديث القائمة الجانبية
   └─ sidebar.component.html

9️⃣ الاختبار والتصحيح
   └─ npm start
   └─ اختبر الميزات الجديدة
```
