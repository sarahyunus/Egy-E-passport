# 🎨 شرح الـ Design والمكونات من الصورة

## الصورة المرسلة: مظهر تطبيق Egy E-Passport

### نظرة عامة على الصورة 📸

الصورة تظهر:
```
┌─────────────────────────────────────────────────────┐
│                                    Egy E-Passport   │
│                                    (شعار وكلمة ترحيب)│
└─────────────────────────────────────────────────────┘

│
├─ 👤 أحمد محمد علي
│  مرحباً بك أحمد! (تحية شخصية)
│
├─┬────────────────────────────────────────────────────┐
│ │  جواز السفر الرقمي                                │
│ │  ✅ تم المصادقة                                  │
│ │                                                  │
│ │  [QR CODE]        أحمد محمد علي                │
│ │                   EP-2025-0058247              │
│ │                   صالح من 10:30                 │
│ │                   حتى 2025-20                   │
│ │                                                  │
│ │  [زر: تحديث QR]  [معلومات إضافية]            │
└─┴────────────────────────────────────────────────────┘

└─ حالة الطلب ← يوضح عدة مراحل للطلب

└─ 4 بطاقات أفقية:
   ├─ شهادة ميلاد (مع علامة ✓)
   ├─ الرقاقة الذكية (مع علامة ✓)
   ├─ البيانات الشخصية (مع علامة ✓)
   └─ بدء عملية جديدة

└─ إجراءات سريعة:
   ├─ عرض QR
   ├─ تحميل PDF
   ├─ عرض
   └─ طباعة
```

---

## تحليل المكونات 🧩

### 1️⃣ Header Section (الجزء العلوي)
**يجب أن يحتوي على:**
```html
<div class="header">
  <!-- الشعار -->
  <img src="logo.png" alt="Egy E-Passport">
  
  <!-- تحية شخصية -->
  <h1>مرحباً بك، أحمد محمد علي 👋</h1>
  <p>جواز السفر الإلكتروني الخاص بك</p>
  
  <!-- شريط المعلومات -->
  <div class="info-bar">
    <span>آخر تحديث: 15 يناير 2024</span>
    <span>الحالة: نشط ✓</span>
  </div>
</div>
```

---

### 2️⃣ Digital Passport Card (بطاقة جواز السفر الرقمي)
**يجب أن تحتوي على:**

```html
<div class="passport-card">
  <!-- الرأس -->
  <div class="card-header">
    <span class="badge">تم المصادقة ✓</span>
    <span class="title">جواز السفر الرقمي</span>
  </div>

  <!-- محتوى البطاقة -->
  <div class="card-body">
    <!-- القسم الأيسر: QR Code -->
    <div class="qr-section">
      <div class="qr-placeholder">
        [صورة QR Code]
      </div>
      <button class="btn-update">تحديث رمز QR 🔄</button>
    </div>

    <!-- القسم الأيمن: البيانات -->
    <div class="passport-info">
      <p class="name">أحمد محمد علي</p>
      <p class="passport-number">EP-2025-0058247</p>
      
      <div class="validity">
        <p>صالح من: 10:30 يناير</p>
        <p>حتى: 2025-20</p>
      </div>
    </div>
  </div>
</div>
```

**الأنماط (CSS):**
```css
.passport-card {
  background: linear-gradient(135deg, #1a1a1a, #2d2d2d);
  color: white;
  border-radius: 12px;
  padding: 20px;
  margin: 20px 0;
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 20px;
}

.qr-section {
  text-align: center;
}

.qr-placeholder {
  width: 200px;
  height: 200px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  margin-bottom: 15px;
}
```

---

### 3️⃣ Application Status Section (حالة الطلب)

**يجب أن يعرض:**
- اسم المرحلة الحالية
- نسبة التقدم (progress bar)
- المراحل السابقة واللاحقة

```html
<div class="application-status">
  <h3>حالة الطلب</h3>
  
  <!-- شريط التقدم -->
  <div class="progress-bar">
    <div class="progress" style="width: 50%"></div>
  </div>
  
  <!-- المراحل -->
  <div class="stages">
    <div class="stage completed">
      <span class="number">1</span>
      <span class="label">البيانات الشخصية</span>
      <span class="icon">✓</span>
    </div>
    
    <div class="stage completed">
      <span class="number">2</span>
      <span class="label">تحميل المستندات</span>
      <span class="icon">✓</span>
    </div>
    
    <div class="stage active">
      <span class="number">3</span>
      <span class="label">التحقق</span>
      <span class="icon">⏳</span>
    </div>
    
    <div class="stage pending">
      <span class="number">4</span>
      <span class="label">الموافقة</span>
      <span class="icon">◯</span>
    </div>
  </div>
</div>
```

---

### 4️⃣ Required Documents Section (المستندات المطلوبة)

**4 بطاقات أفقية:**

```html
<div class="documents-section">
  <h3>المستندات المطلوبة</h3>
  
  <div class="documents-grid">
    <!-- شهادة ميلاد -->
    <div class="document-card verified">
      <div class="icon">📄</div>
      <h4>شهادة ميلاد</h4>
      <p>تم التحقق ✓</p>
      <button class="btn-view">عرض</button>
    </div>

    <!-- الرقاقة الذكية -->
    <div class="document-card verified">
      <div class="icon">💾</div>
      <h4>الرقاقة الذكية</h4>
      <p>تم التحقق ✓</p>
      <button class="btn-view">عرض</button>
    </div>

    <!-- البيانات الشخصية -->
    <div class="document-card verified">
      <div class="icon">👤</div>
      <h4>البيانات الشخصية</h4>
      <p>تم التحقق ✓</p>
      <button class="btn-view">عرض</button>
    </div>

    <!-- بدء عملية جديدة -->
    <div class="document-card new">
      <div class="icon">➕</div>
      <h4>عملية جديدة</h4>
      <p>ابدأ الآن</p>
      <button class="btn-start">ابدأ</button>
    </div>
  </div>
</div>
```

**الأنماط:**
```css
.documents-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-top: 20px;
}

.document-card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  transition: all 0.3s;
}

.document-card.verified {
  border-color: #4caf50;
  background: #f1f8f4;
}

.document-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}
```

---

### 5️⃣ Quick Actions Section (الإجراءات السريعة)

**4 أزرار/خيارات:**

```html
<div class="quick-actions">
  <h3>إجراءات سريعة</h3>
  
  <div class="actions-grid">
    <!-- عرض QR -->
    <a href="#" class="action-button">
      <div class="icon">📱</div>
      <span>عرض QR</span>
    </a>

    <!-- تحميل PDF -->
    <a href="#" class="action-button">
      <div class="icon">📥</div>
      <span>تحميل PDF</span>
    </a>

    <!-- عرض التفاصيل -->
    <a href="#" class="action-button">
      <div class="icon">👁️</div>
      <span>عرض</span>
    </a>

    <!-- طباعة -->
    <a href="#" class="action-button">
      <div class="icon">🖨️</div>
      <span>طباعة</span>
    </a>
  </div>
</div>
```

---

## كيفية تنفيذ الـ Design في Angular

### الخطوة 1: إنشاء Dashboard Component

```typescript
// src/app/pages/dashboard/dashboard.component.ts

import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WalletService } from '../../features/wallet/services/wallet.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  private walletService = inject(WalletService);

  passport = signal<any>(null);
  userName = signal<string>('أحمد محمد علي');
  applicationStatus = signal<any>(null);
  
  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.walletService.getPassport().subscribe(passport => {
      this.passport.set(passport);
    });

    // تحميل حالة الطلب أيضاً
  }

  refreshQR() {
    this.walletService.refreshQR().subscribe(newQR => {
      console.log('QR تم تحديثه');
    });
  }
}
```

### الخطوة 2: إنشاء Template HTML

```html
<!-- src/app/pages/dashboard/dashboard.component.html -->

<div class="dashboard-container" dir="rtl">
  <!-- Header -->
  <div class="header-section">
    <img src="assets/logo.png" alt="Logo" class="logo">
    <div class="welcome-section">
      <h1>مرحباً بك، {{ userName() }} 👋</h1>
      <p>جواز السفرك الإلكتروني الخاص بك</p>
    </div>
  </div>

  <!-- Passport Card -->
  <div class="passport-card" *ngIf="passport()">
    <div class="card-header">
      <span class="badge">تم المصادقة ✓</span>
      <span class="title">جواز السفر الرقمي</span>
    </div>

    <div class="card-body">
      <!-- QR Code -->
      <div class="qr-section">
        <div class="qr-placeholder">
          <img [src]="passport().qrCode" alt="QR Code">
        </div>
        <button class="btn btn-warning" (click)="refreshQR()">
          تحديث رمز QR 🔄
        </button>
      </div>

      <!-- Passport Info -->
      <div class="passport-info">
        <p class="name">{{ passport().number }}</p>
        <p class="validity">
          صالح من: {{ passport().issuedDate | date: 'dd/MM/yyyy' }}
        </p>
        <p class="validity">
          حتى: {{ passport().expiryDate | date: 'dd/MM/yyyy' }}
        </p>
      </div>
    </div>
  </div>

  <!-- Application Status (سيتم إضافتها لاحقاً) -->

  <!-- Documents Section (سيتم إضافتها لاحقاً) -->

  <!-- Quick Actions Section (سيتم إضافتها لاحقاً) -->
</div>
```

### الخطوة 3: إضافة Styles

```css
/* src/app/pages/dashboard/dashboard.component.css */

.dashboard-container {
  padding: 20px;
  background: #f5f5f5;
  min-height: 100vh;
}

.header-section {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 40px;
  padding-bottom: 20px;
  border-bottom: 2px solid #ddd;
}

.logo {
  width: 60px;
  height: 60px;
}

.welcome-section h1 {
  margin: 0;
  color: #333;
  font-size: 28px;
}

.welcome-section p {
  margin: 5px 0 0 0;
  color: #666;
}

/* Passport Card */
.passport-card {
  background: linear-gradient(135deg, #1a1a1a, #2d2d2d);
  color: white;
  border-radius: 12px;
  padding: 30px;
  margin-bottom: 30px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.badge {
  background: #4caf50;
  color: white;
  padding: 5px 15px;
  border-radius: 20px;
  font-size: 12px;
}

.title {
  font-size: 18px;
  font-weight: bold;
}

.card-body {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 30px;
  align-items: center;
}

.qr-section {
  text-align: center;
}

.qr-placeholder {
  background: white;
  width: 200px;
  height: 200px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 15px;
}

.qr-placeholder img {
  max-width: 100%;
  max-height: 100%;
}

.passport-info p {
  margin: 10px 0;
}

.passport-info .name {
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 15px;
}

.validity {
  font-size: 14px;
  color: #ccc;
}
```

---

## القائمة الكاملة للمكونات المطلوبة

```
✅ Dashboard
   ├─ Header (ترحيب وشعار)
   ├─ Digital Passport Card
   │  ├─ QR Code Display
   │  ├─ Passport Info
   │  └─ Refresh Button
   ├─ Application Status
   │  ├─ Progress Bar
   │  └─ Stage Indicators
   ├─ Documents Section
   │  └─ Document Cards (4)
   └─ Quick Actions
      └─ Action Buttons (4)

✅ Wallet Feature
   ├─ Wallet Balance
   ├─ Passport Details
   ├─ QR Code Manager
   └─ PDF Download

✅ Applications Feature
   ├─ Applications List
   ├─ Application Form
   ├─ Document Upload
   ├─ Application Status
   └─ Submit Application
```

---

## خطوات التنفيذ 🚀

```
1️⃣ إنشاء Dashboard Component
   └─ npm generate component pages/dashboard

2️⃣ إنشاء Wallet Service & Component
   └─ (اتبع الخطوات السابقة)

3️⃣ إنشاء Applications Service & Component
   └─ (اتبع الخطوات السابقة)

4️⃣ تصميم الـ HTML والـ CSS حسب الصورة
   └─ استخدم Grid و Flexbox

5️⃣ ربط البيانات مع الـ Services
   └─ استخدم async pipe أو signals

6️⃣ الاختبار
   └─ npm start وتفقد الواجهة
```

---

**🎉 الآن لديك شرح كامل للـ Design وكيفية تنفيذه!**
