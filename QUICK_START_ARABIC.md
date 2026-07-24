# 🚀 دليل البدء السريع - خطوة بخطوة

## الخطوة 0️⃣: فهم البيئة

أولاً، افهم أن لديك **3 أنواع من الملفات:**

```
1. 📁 Models/Types - تعريف الأنواع
   └─ src/app/shared/models/

2. 🔧 Services - التواصل مع API
   └─ src/app/features/*/services/

3. 🎨 Components - واجهة المستخدم
   └─ src/app/features/*/
```

---

## الخطوة 1️⃣: تشغيل التطبيق مع البيانات الوهمية

### أولاً: تفعيل الـ Mock

```bash
# 1. افتح الملف:
src/environments/environment.development.ts

# 2. تأكد أن useMockData = true
export const environment = {
  baseApiUrl: 'https://egypassport.runasp.net',
  useMockData: true,  ✅ ← يجب أن يكون true
  mockDelay: 500,
};

# 3. احفظ الملف
```

### ثانياً: شغّل التطبيق

```bash
npm start
# التطبيق سيفتح على: http://localhost:4200
```

### ثالثاً: سجل دخول بأي بيانات

```
البريد الإلكتروني: test@example.com
الكلمة السرية: أي شيء

✅ سيدخلك فوراً بدون توكن حقيقي
```

---

## الخطوة 2️⃣: فهم كيفية عمل البيانات الوهمية

```typescript
// عندما تفتح Dashboard:
1. dashboard.component.ts يستدعي documentService.getDocuments()
   ↓
2. documentService ترسل HTTP GET /api/documents
   ↓
3. mockInterceptor يعترض الطلب
   ↓
4. يرد MOCK_DOCUMENTS_RESPONSE بدلاً من الطلب الحقيقي
   ↓
5. dashboard يحصل على البيانات ويعرضها
   ✅ كل هذا في 500ms (simulated delay)
```

---

## الخطوة 3️⃣: إضافة الميزات الجديدة

### أ) إضافة Wallet Feature

#### المرحلة 1: إنشاء الملفات

```bash
# أنشئ الهيكل التالي:
src/app/features/wallet/
├── services/
│   ├── wallet.service.ts
│   └── wallet.service.spec.ts
├── wallet.component.ts
├── wallet.component.html
├── wallet.component.css
└── wallet.component.spec.ts
```

#### المرحلة 2: إنشاء Service

```typescript
// src/app/features/wallet/services/wallet.service.ts

import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

interface Wallet {
  id: string;
  balance: number;
  status: string;
}

interface Passport {
  id: string;
  number: string;
  expiryDate: Date;
  status: string;
}

interface QRCode {
  qrCode: string;
  expiryDate: Date;
}

@Injectable({ providedIn: 'root' })
export class WalletService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.baseApiUrl}/api/wallet`;

  getWallet(): Observable<Wallet> {
    return this.http.get<Wallet>(this.baseUrl);
  }

  getPassport(): Observable<Passport> {
    return this.http.get<Passport>(`${this.baseUrl}/passport`);
  }

  getQRCode(): Observable<QRCode> {
    return this.http.get<QRCode>(`${this.baseUrl}/qr`);
  }

  refreshQR(): Observable<QRCode> {
    return this.http.post<QRCode>(`${this.baseUrl}/qr/refresh`, {});
  }

  getPassportPDF(): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/passport/pdf`, {
      responseType: 'blob'
    });
  }
}
```

#### المرحلة 3: إنشاء Component

```typescript
// src/app/features/wallet/wallet.component.ts

import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WalletService } from './services/wallet.service';
import { ToastrService } from 'ngx-toastr';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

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

  wallet = signal<any>(null);
  passport = signal<any>(null);
  qrCode = signal<any>(null);
  loading = signal(false);

  ngOnInit() {
    this.loadWalletData();
  }

  loadWalletData() {
    this.loading.set(true);

    // تحميل بيانات المحفظة
    this.walletService.getWallet()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (wallet) => this.wallet.set(wallet),
        error: () => this.toastr.error('خطأ في تحميل المحفظة')
      });

    // تحميل جواز السفر
    this.walletService.getPassport()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (passport) => this.passport.set(passport),
        error: () => this.toastr.error('خطأ في تحميل جواز السفر')
      });

    // تحميل رمز QR
    this.walletService.getQRCode()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (qr) => this.qrCode.set(qr),
        error: () => this.toastr.error('خطأ في تحميل QR')
      });

    this.loading.set(false);
  }

  refreshQRCode() {
    this.walletService.refreshQR()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (newQR) => {
          this.qrCode.set(newQR);
          this.toastr.success('تم تحديث رمز QR');
        },
        error: () => this.toastr.error('خطأ في التحديث')
      });
  }

  downloadPDF() {
    this.walletService.getPassportPDF()
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: (blob) => {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'passport.pdf';
          a.click();
          window.URL.revokeObjectURL(url);
          this.toastr.success('تم التحميل');
        },
        error: () => this.toastr.error('خطأ في التحميل')
      });
  }
}
```

#### المرحلة 4: إنشاء Template

```html
<!-- src/app/features/wallet/wallet.component.html -->

<div class="container mt-4">
  <h1>محفظتي الرقمية</h1>

  <!-- جواز السفر -->
  <div class="card mb-4">
    <div class="card-header">
      <h3>جواز السفر</h3>
    </div>
    <div class="card-body" *ngIf="passport(); else loading">
      <p><strong>الرقم:</strong> {{ passport().number }}</p>
      <p><strong>تاريخ الانتهاء:</strong> {{ passport().expiryDate | date: 'dd/MM/yyyy' }}</p>
      <p><strong>الحالة:</strong> 
        <span class="badge" [ngClass]="{
          'bg-success': passport().status === 'valid',
          'bg-danger': passport().status === 'expired'
        }">
          {{ passport().status === 'valid' ? 'صالح' : 'منتهي' }}
        </span>
      </p>
      <button class="btn btn-primary" (click)="downloadPDF()">
        تحميل PDF
      </button>
    </div>
    <ng-template #loading>
      <div class="spinner-border"></div>
    </ng-template>
  </div>

  <!-- رمز QR -->
  <div class="card">
    <div class="card-header">
      <h3>رمز QR</h3>
    </div>
    <div class="card-body" *ngIf="qrCode(); else loading2">
      <img [src]="qrCode().qrCode" alt="QR Code" style="max-width: 300px; margin-bottom: 20px;">
      <br>
      <button class="btn btn-warning" (click)="refreshQRCode()">
        تحديث رمز QR
      </button>
    </div>
    <ng-template #loading2>
      <div class="spinner-border"></div>
    </ng-template>
  </div>
</div>
```

---

### ب) إضافة Applications Feature

نفس الخطوات السابقة لـ Wallet:

```bash
# أنشئ:
src/app/features/applications/
├── services/
│   ├── application.service.ts
│   └── application.service.spec.ts
├── applications.component.ts
├── applications.component.html
└── applications.component.css
```

> تابع نفس النمط كما في Wallet

---

## الخطوة 4️⃣: إضافة المسارات (Routes)

```typescript
// src/app/app.routes.ts

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout.component')
      .then(m => m.MainLayoutComponent),
    children: [
      // ✅ المسارات الموجودة
      { path: 'documents', loadComponent: ... },
      { path: 'notifications', loadComponent: ... },

      // 🆕 المسارات الجديدة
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
    ]
  }
];
```

---

## الخطوة 5️⃣: تحديث القائمة الجانبية

```html
<!-- src/app/shared/components/sidebar/sidebar.component.html -->

<nav class="sidebar">
  <!-- الروابط الموجودة -->
  <a routerLink="/dashboard">الرئيسية</a>
  <a routerLink="/documents">المستندات</a>
  <a routerLink="/notifications">الإشعارات</a>

  <!-- الروابط الجديدة -->
  <a routerLink="/wallet">محفظتي</a>
  <a routerLink="/applications">طلباتي</a>
</nav>
```

---

## الخطوة 6️⃣: الاختبار

```bash
# شغّل التطبيق:
npm start

# اختبر:
1. اضغط على "محفظتي" - سترى البيانات الوهمية
2. اضغط على "تحديث رمز QR" - سيحديث الـ QR
3. اضغط على "تحميل PDF" - سيحمل الملف
4. اضغط على "طلباتي" - سترى الطلبات الوهمية
```

---

## الخطوة 7️⃣: التبديل إلى البيانات الحقيقية

عندما يكون السيرفر جاهزاً:

```typescript
// src/environments/environment.development.ts

export const environment = {
  baseApiUrl: 'https://egypassport.runasp.net',
  useMockData: false,  // ← غيّر إلى false
  mockDelay: 500,
};
```

---

## الخطوة 8️⃣: التشخيص والمشاكل الشائعة

### المشكلة: البيانات الوهمية لا تظهر

**الحل:**
```bash
1. تأكد من: useMockData = true في environment.development.ts
2. افتح Console (F12) وابحث عن: 🔵 [MOCK]
3. أعد تحميل الصفحة
```

### المشكلة: لا تستطيع الدخول

**الحل:**
```bash
1. افتح Console (F12)
2. الصق:
   localStorage.setItem('token', 'mock-token');
   location.reload();
```

### المشكلة: الـ API لا يعمل

**الحل:**
```bash
1. افتح Network tab (F12)
2. تحقق أن الطلبات تصل إلى /api
3. تحقق أن Status = 200
4. إذا Status = 404، الـ endpoint غير صحيح
```

---

## قائمة التحقق النهائية ✅

- [ ] تشغيل التطبيق: `npm start`
- [ ] تفعيل Mock Mode: `useMockData = true`
- [ ] دخول التطبيق بأي بيانات
- [ ] عرض Dashboard
- [ ] عرض Wallet (باستخدام البيانات الوهمية)
- [ ] عرض Applications
- [ ] تحديث QR Code
- [ ] تحميل PDF
- [ ] التحقق من Console (لا توجد أخطاء)
- [ ] معاينة البيانات الوهمية (F12 → Console)

---

## معلومات إضافية مهمة

### 📚 الملفات التي أنشأناها:

```
✅ ARABIC_GUIDE.md - شرح عربي شامل
✅ NEW_FEATURES_GUIDE_ARABIC.md - شرح الـ APIs والـ Features
✅ CODE_REVIEW_GUIDE.md - دليل فحص الكود
✅ CODE_REVIEW_CHECKLIST.md - قائمة التحقق
✅ PROJECT_SPECIFIC_ISSUES.md - المشاكل والحلول
✅ mock-wallet.data.ts - البيانات الوهمية للمحفظة
✅ mock-applications.data.ts - البيانات الوهمية للطلبات
✅ تحديث mock.interceptor.ts - إضافة الـ endpoints الجديدة
```

### 📞 للمساعدة:

1. اقرأ `ARABIC_GUIDE.md` - شرح شامل بالعربية
2. اقرأ `NEW_FEATURES_GUIDE_ARABIC.md` - شرح الـ APIs
3. افتح Browser Console - ابحث عن الأخطاء
4. شغّل `ng test` - اختبر الكود

---

**🎉 أنت الآن جاهز للبدء في التطوير!**
