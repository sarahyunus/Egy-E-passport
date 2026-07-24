# شرح البروجكت بالعربية 🇪🇬

## الجزء الأول: فهم هيكل البروجكت

### ✅ ما هو Egy E-Passport؟

تطبيق Angular 19 لإدارة جواز السفر الإلكتروني المصري، يتيح للمستخدمين:
- ✅ تسجيل الدخول والتسجيل
- ✅ عرض وإدارة المستندات
- ✅ إنشاء طلبات جديدة
- ✅ تتبع حالة الطلبات
- ✅ عرض جواز السفر الرقمي
- ✅ إدارة المحفظة الرقمية

---

## الجزء الثاني: هيكل المشروع وشرح كل مجلد

```
src/app/
├── core/                    # ← المنطق الأساسي للتطبيق
│   ├── models/              # ← تعريف الأنواع (interfaces)
│   │   └── iauth.ts         # ← أنواع المصادقة (Login, Signup...)
│   └── mocks/               # ← بيانات وهمية للاختبار
│
├── features/                # ← الميزات الرئيسية
│   ├── auth/                # ← تسجيل الدخول والتسجيل
│   ├── notifications/       # ← الإشعارات
│   ├── profile/             # ← ملف المستخدم الشخصي
│   ├── settings/            # ← الإعدادات
│   └── [YOUR NEW FEATURE]/  # ← ميزات جديدة
│
├── pages/                   # ← الصفحات الرئيسية
│   └── documents/           # ← صفحة المستندات
│
├── shared/                  # ← مشترك بين جميع الأجزاء
│   ├── components/          # ← أزرار، حقول إدخال... إلخ
│   ├── models/              # ← أنواع مشتركة
│   └── validators/          # ← التحقق من صحة البيانات
│
├── services/                # ← اتصال بالـ API
│   ├── auth.service.ts      # ← تسجيل دخول/تسجيل
│   ├── document.service.ts  # ← المستندات
│   └── me.service.ts        # ← بيانات المستخدم
│
├── Interceptors/            # ← التقاط جميع طلبات HTTP
│   ├── auth.interceptor.ts  # ← إضافة التوكن تلقائياً
│   └── mock.interceptor.ts  # ← البيانات الوهمية (الذي أنشأناه)
│
└── layouts/                 # ← التخطيط العام
    └── main-layout/         # ← Header + Sidebar + Content
```

---

## الجزء الثالث: شرح ملف تلف

### 📁 `src/app/core/models/iauth.ts`
**الدور:** تعريف أنواع البيانات للمصادقة

```typescript
// ← هذا يخبر TypeScript: عندما يسجل مستخدم دخول،
// ← يجب أن يرسل الإيميل/الهاتف والكلمة السرية

export interface ILogin {
  emailOrMobile: string,    // ← الإيميل أو الهاتف
  password: string          // ← كلمة السر
}

export interface ISignup {
  fullName: string,
  email: string,
  mobileNumber: string,
  password: string,
  confirmPassword: string,
  termsAccepted: boolean    // ← قبول الشروط
}
```

**متى نستخدمه:**
```typescript
// عندما نسجل دخول مستخدم
const loginData: ILogin = {
  emailOrMobile: "ahmed@example.com",
  password: "123456"
};

// TypeScript سيحذرنا إذا نسينا حقل
const wrongData: ILogin = {
  emailOrMobile: "ahmed@example.com"
  // ❌ خطأ! نسينا password
};
```

---

### 📁 `src/app/services/auth.service.ts`
**الدور:** التواصل مع الـ API لتسجيل الدخول

```typescript
// هذا الملف يرسل بيانات المستخدم للسيرفر

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  // يرسل بيانات تسجيل الدخول للسيرفر
  login(email: string, password: string): Observable<ILogin> {
    return this.http.post(
      `${environment.baseApiUrl}/api/auth/login`, // ← عنوان السيرفر
      { emailOrMobile: email, password }           // ← البيانات
    );
  }

  // يرسل بيانات التسجيل الجديد
  register(userData: ISignup): Observable<ISignup> {
    return this.http.post(
      `${environment.baseApiUrl}/api/auth/register`,
      userData
    );
  }
}
```

**متى نستخدمه:**
```typescript
// في مكون تسجيل الدخول
export class LoginComponent {
  constructor(private authService: AuthService) {}

  login() {
    // نطلب من الخدمة تسجيل الدخول
    this.authService.login("ahmed@example.com", "123456")
      .subscribe(response => {
        console.log("تم تسجيل الدخول بنجاح!");
        // حفظ التوكن
        localStorage.setItem('token', response.token);
      });
  }
}
```

---

### 📁 `src/app/Interceptors/auth.interceptor.ts`
**الدور:** إضافة التوكن تلقائياً لكل طلب HTTP

```typescript
// مثل "أمين المخزن" الذي يضيف جواز السفر لكل حقيبة
// قبل إرسالها!

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // احصل على التوكن من localStorage
  const token = localStorage.getItem('token');

  if (token) {
    // أضف التوكن للطلب
    const cloned = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
    return next(cloned);
  }

  return next(req);
};
```

**متى يعمل:**
```
كل طلب HTTP:

❌ بدون interceptor:
POST /api/documents
  (بدون توكن) → 401 Unauthorized

✅ مع interceptor:
POST /api/documents
  + Authorization: Bearer eyJh...  → 200 OK
```

---

### 📁 `src/app/Interceptors/mock.interceptor.ts` (الجديد!)
**الدور:** إرجاع بيانات وهمية عند تشغيل الاختبار

```typescript
// بدلاً من الاتصال بالسيرفر الحقيقي،
// نرد بيانات وهمية للاختبار السريع

export const mockInterceptor: HttpInterceptorFn = (req, next) => {
  // إذا كان useMockData = true
  if (!environment.useMockData) {
    return next(req); // اتصل بالسيرفر الحقيقي
  }

  // إذا كان طلب تسجيل دخول
  if (req.url.includes('/api/auth/login') && req.method === 'POST') {
    console.log('🔵 [MOCK] تسجيل دخول');
    // رد بيانات وهمية
    return of(MOCK_LOGIN_RESPONSE).pipe(delay(500));
  }

  // للطلبات الأخرى، اتصل بالسيرفر
  return next(req);
};
```

---

### 📁 `src/app/shared/models/notification.model.ts`
**الدور:** تعريف نوع الإشعارات

```typescript
// هذا يخبر TypeScript: الإشعار يجب أن يكون كذا

export interface Notification {
  id: number;
  title: string;
  description: string;
  timestamp: Date;
  status: 'new' | 'read';  // ← إما جديد أو مقروء
  type: 'approved' | 'update' | 'rejected';  // ← نوع الإشعار
}
```

---

## الجزء الرابع: شرح Mocking (البيانات الوهمية)

### ❓ لماذا نستخدم Mocking؟

```
بدون Mocking:
1. تشغيل التطبيق
2. انتظر حتى يتصل بالسيرفر (قد ينقطع الإنترنت)
3. إذا لم يعمل السيرفر، لا تستطيع الاختبار
4. بطيء جداً

مع Mocking:
1. تشغيل التطبيق
2. رد فوري (ملي ثانية)
3. تعمل دائماً (بلا سيرفر)
4. سريع جداً
```

---

### 🔧 كيفية عمل Mocking في البروجكت؟

**الخطوة 1: تفعيل الـ Mock**
```typescript
// src/environments/environment.development.ts
export const environment = {
  baseApiUrl: 'https://egypassport.runasp.net',
  useMockData: true,  // ← فعّل الـ Mock
  mockDelay: 500,     // ← تأخير 500 ملي ثانية (محاكاة الإنترنت)
};
```

**الخطوة 2: تعريف البيانات الوهمية**
```typescript
// src/app/core/mocks/mock-auth.data.ts
export const MOCK_USER = {
  id: '123',
  email: 'test@example.com',
  fullName: 'أحمد محمد',
};

export const MOCK_LOGIN_RESPONSE = {
  token: 'eyJhbGciOiJIUzI1NiIs...',
  user: MOCK_USER,
};
```

**الخطوة 3: اعتراض الطلبات والرد بالبيانات الوهمية**
```typescript
// src/app/Interceptors/mock.interceptor.ts
export const mockInterceptor: HttpInterceptorFn = (req, next) => {
  if (!environment.useMockData) return next(req);

  if (req.url.includes('/api/auth/login')) {
    return of(MOCK_LOGIN_RESPONSE).pipe(delay(500));
  }

  return next(req);
};
```

---

### 🎯 مثال عملي: تسجيل الدخول مع Mocking

```typescript
// المكون (component)
export class LoginComponent {
  constructor(private authService: AuthService) {}

  login() {
    this.authService.login('test@example.com', '123456')
      .subscribe(response => {
        console.log(response);
        // ✅ رد البيانات الوهمية فوراً (بلا سيرفر)
      });
  }
}

// الخدمة (service)
export class AuthService {
  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post('/api/auth/login', { email, password });
    // HTTP Interceptor سيعترض هذا ويرد البيانات الوهمية
  }
}

// Interceptor يعترض الطلب
export const mockInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.url.includes('/api/auth/login')) {
    return of(MOCK_LOGIN_RESPONSE).pipe(delay(500));
    // ← رد البيانات الوهمية + انتظر 500 ملي
  }
  return next(req);
};
```

**النتيجة:**
```
المستخدم يكتب البريد والكلمة السر
       ↓
يضغط تسجيل دخول
       ↓
HTTP Interceptor يعترض الطلب
       ↓
يرد البيانات الوهمية (MOCK_LOGIN_RESPONSE)
       ↓
المكون يحصل على البيانات
       ↓
تسجيل دخول ناجح! ✅
```

---

## الجزء الخامس: أسماء الملفات ولماذا سميت هكذا

| الملف | المعنى | السبب |
|------|--------|------|
| `.service.ts` | خدمة (اتصال API) | للتواصل مع السيرفر |
| `.component.ts` | مكون (واجهة المستخدم) | لعرض البيانات للمستخدم |
| `.model.ts` أو `.ts` | نوع البيانات | لتعريف الأنواع |
| `.interceptor.ts` | اعتراض الطلبات | لمعالجة جميع الطلبات |
| `.spec.ts` | اختبارات | لاختبار الكود |
| `.guard.ts` | حماية الطرق | للتحقق من الصلاحيات |

---

## الجزء السادس: مصادر التعلم المهمة

### 📚 لفهم Project Structure:
1. **التوثيق الرسمي (English):**
   - https://angular.io/guide/styleguide
   - https://angular.io/guide/standalone-components

2. **مقالات عربية:**
   - ابحث عن "Angular Project Structure" على Medium
   - "أفضل ممارسات Angular" على dev.to

### 📚 لفهم Services:
1. https://angular.io/guide/dependency-injection
2. https://angular.io/guide/http

### 📚 لفهم Interceptors:
1. https://angular.io/guide/http-intercept-requests-and-responses

### 📚 لفهم RxJS (Observable):
1. https://rxjs.dev/
2. https://angular.io/guide/rx-library

---

## الجزء السابع: الملفات المهمة وترتيب أهميتها

### 🔴 مهم جداً (افهمها أولاً):
1. `app.routes.ts` - تعريف المسارات (أي صفحة تروح لأين)
2. `app.config.ts` - إعدادات التطبيق
3. `auth.service.ts` - خدمة تسجيل الدخول
4. `auth.interceptor.ts` - إضافة التوكن للطلبات

### 🟠 مهم (افهمها ثانياً):
1. `/shared/models/` - أنواع البيانات
2. `/features/auth/` - مكونات تسجيل الدخول
3. `/services/` - جميع الخدمات

### 🟡 تفاصيل (افهمها لاحقاً):
1. `.spec.ts` - الاختبارات
2. `environments/` - الإعدادات
3. `mocks/` - البيانات الوهمية

---

## الجزء الثامن: ملخص سريع "كل ملف بيعمل ايه؟"

```
1️⃣ التطبيق يبدأ
   ↓
2️⃣ main.ts - نقطة الدخول (entry point)
   ↓
3️⃣ app.config.ts - إعدادات (services, interceptors)
   ↓
4️⃣ app.routes.ts - تحديد الصفحات
   ↓
5️⃣ app.component.ts - الشاشة الرئيسية
   ↓
6️⃣ المستخدم يفتح تطبيق
   ↓
7️⃣ يرى login page (في login.component.ts)
   ↓
8️⃣ يدخل الإيميل والكلمة السرية
   ↓
9️⃣ يضغط تسجيل دخول
   ↓
🔟 login.component.ts يستدعي authService.login()
   ↓
1️⃣1️⃣ authService يرسل HTTP request
   ↓
1️⃣2️⃣ mockInterceptor يعترض الطلب (يرد بيانات وهمية أو حقيقية)
   ↓
1️⃣3️⃣ authInterceptor يضيف التوكن (تلقائياً)
   ↓
1️⃣4️⃣ السيرفر يرد الرد (أو البيانات الوهمية)
   ↓
1️⃣5️⃣ login.component يحفظ التوكن في localStorage
   ↓
1️⃣6️⃣ ينقل المستخدم للصفحة الرئيسية (dashboard)
   ↓
1️⃣7️⃣ dashboard.component يستدعي services لتحميل البيانات
   ↓
✅ تطبيق يعمل بنجاح!
```

---

## الخلاصة: ماذا فعلنا في Setup الـ Mocking؟

```
الملفات التي أنشأناها:
✅ src/environments/environment.mock.ts
✅ src/app/core/mocks/mock-auth.data.ts
✅ src/app/core/mocks/mock-documents.data.ts
✅ src/app/core/mocks/mock-notifications.data.ts
✅ src/app/Interceptors/mock.interceptor.ts

الملفات التي عدلناها:
✅ src/environments/environment.development.ts (أضفنا useMockData)
✅ src/environments/environment.ts (أضفنا useMockData)
✅ src/app/app.config.ts (أضفنا mock interceptor)

الفائدة:
✅ تستطيع الاختبار بسرعة (بلا سيرفر)
✅ بيانات الاختبار تماماً كالحقيقية
✅ يعمل بلا إنترنت
✅ تطوير أسرع
```
