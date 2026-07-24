# Complete Code Review & Best Practices Guide

## **PART 1: Why Hardcoded URLs Are Bad - Real Example**

### ❌ BAD - Hardcoded URL (Your Current Code)
```typescript
// notification-store.service.ts
export class NotificationStoreService {
  private readonly baseUrl = 'https://egypassport.runasp.net/api/me/notifications';
  
  loadCount(): void {
    this.http.get(this.baseUrl).subscribe(...);
  }
}
```

**Why this is bad:**

| Problem | Impact | Risk |
|---------|--------|------|
| **Scattered URLs** | Multiple copies across codebase | If URL changes, need to find & update 10+ files |
| **Environment mixing** | Dev/staging/prod URLs mixed | Accidentally deploy staging URL to production |
| **No flexibility** | Can't test different endpoints | Switching servers requires code changes |
| **Version conflicts** | Old API version hardcoded | Can't easily upgrade API version |
| **Duplication** | Same URL written multiple times | Code becomes harder to maintain |
| **No central control** | Each service owns its URL | Team has no single source of truth |

**Real scenario:**
```typescript
// service-1.ts
const url = 'https://egypassport.runasp.net/api/documents';

// service-2.ts
const url = 'https://egypassport.runasp.net/api/documents'; // Copy-paste error

// service-3.ts
const url = 'https://staging.egypassport.runasp.net/api/documents'; // Wrong env!

// Now you have 3 different URLs for same endpoint 😱
```

---

### ✅ GOOD - Centralized Configuration
```typescript
// environments/environment.ts
export const environment = {
  baseApiUrl: 'https://api.egypassport.eg',
  apiEndpoints: {
    notifications: '/api/me/notifications',
    documents: '/api/documents',
    auth: '/api/auth',
  }
};

// notification-store.service.ts
export class NotificationStoreService {
  private baseUrl = `${environment.baseApiUrl}${environment.apiEndpoints.notifications}`;
  
  loadCount(): void {
    this.http.get(this.baseUrl).subscribe(...);
  }
}
```

**Benefits:**
- ✅ **Single source of truth** - All URLs in one place
- ✅ **Environment switching** - Dev/staging/prod with one flag
- ✅ **Easy maintenance** - Change URL once, updates everywhere
- ✅ **Version management** - Update API version centrally
- ✅ **No duplication** - One definition, reused everywhere
- ✅ **Team collaboration** - Everyone uses same config

---

## **PART 2: Code Review Methodologies**

### **Method 1: SOLID Principles Review**

#### **S - Single Responsibility Principle**
One class = One reason to change

❌ **BAD:**
```typescript
export class DocumentService {
  // Too many responsibilities!
  
  loadDocuments() { } // Fetching
  parseDocuments() { } // Parsing
  validateDocuments() { } // Validation
  logToFile() { } // Logging
  sendEmail() { } // Email
  updateUI() { } // UI Update
  saveToCache() { } // Caching
}
```

✅ **GOOD:**
```typescript
// Separation of concerns - each class has ONE reason to change
export class DocumentService {
  loadDocuments() { } // ← Only fetches documents
}

export class DocumentValidator {
  validate(doc: Document) { } // ← Only validates
}

export class DocumentParser {
  parse(data: any) { } // ← Only parses
}

export class LogService {
  log(message: string) { } // ← Only logs
}
```

---

#### **O - Open/Closed Principle**
Open for extension, closed for modification

❌ **BAD:**
```typescript
export class NotificationService {
  showNotification(type: string) {
    if (type === 'success') {
      // Success logic
    } else if (type === 'error') {
      // Error logic
    } else if (type === 'warning') {
      // Warning logic
    }
    // Add new type? Must modify this function!
  }
}
```

✅ **GOOD:**
```typescript
interface NotificationStrategy {
  show(message: string): void;
}

export class SuccessNotification implements NotificationStrategy {
  show(message: string) { /* Show success */ }
}

export class ErrorNotification implements NotificationStrategy {
  show(message: string) { /* Show error */ }
}

export class NotificationService {
  constructor(private strategy: NotificationStrategy) {}
  
  show(message: string) {
    this.strategy.show(message); // No modification needed to add new type!
  }
}
```

---

#### **L - Liskov Substitution Principle**
Subclass should be usable wherever parent is used

❌ **BAD:**
```typescript
class Bird {
  fly() { /* fly logic */ }
}

class Penguin extends Bird {
  fly() {
    throw new Error('Penguins cannot fly!'); // ← Breaks contract!
  }
}

// Later, someone uses:
const bird: Bird = new Penguin();
bird.fly(); // ← Crashes! Expected fly() to work
```

✅ **GOOD:**
```typescript
interface Animal {
  move(): void;
}

class Bird implements Animal {
  move() { /* fly logic */ }
}

class Penguin implements Animal {
  move() { /* swim logic */ } // ← Different implementation, same contract
}

// Usage:
const animal: Animal = new Penguin();
animal.move(); // ← Always works as expected
```

---

#### **I - Interface Segregation Principle**
Don't depend on interfaces you don't use

❌ **BAD:**
```typescript
interface UserService {
  getUser(): User;
  updateUser(): void;
  deleteUser(): void;
  sendEmail(): void;
  generateReport(): void;
  managePayments(): void;
  // Too many unrelated methods!
}

// Component only needs getUser() but forced to implement all:
export class ProfileComponent implements UserService {
  getUser() { }
  updateUser() { } // Don't need
  deleteUser() { } // Don't need
  sendEmail() { } // Don't need
  generateReport() { } // Don't need
  managePayments() { } // Don't need
}
```

✅ **GOOD:**
```typescript
// Segregate into smaller interfaces
interface UserReader {
  getUser(): User;
}

interface UserUpdater {
  updateUser(): void;
  deleteUser(): void;
}

interface EmailService {
  sendEmail(): void;
}

interface ReportGenerator {
  generateReport(): void;
}

// Component only implements what it needs:
export class ProfileComponent implements UserReader {
  getUser() { }
}
```

---

#### **D - Dependency Injection Principle**
Inject dependencies, don't create them

❌ **BAD:**
```typescript
export class DocumentComponent {
  private service = new DocumentService(); // ← Hard to test!
  
  loadDocs() {
    this.service.loadDocuments(); // ← Tightly coupled
  }
}

// Testing is hard - can't mock DocumentService
```

✅ **GOOD:**
```typescript
export class DocumentComponent {
  constructor(private service: DocumentService) {} // ← Easy to test!
  
  loadDocs() {
    this.service.loadDocuments();
  }
}

// Testing - inject mock:
const mockService = { loadDocuments: () => [...] };
new DocumentComponent(mockService).loadDocs(); // ✅ Works!
```

---

### **Method 2: DRY Principle (Don't Repeat Yourself)**

❌ **BAD - Repeated Code:**
```typescript
// auth.component.ts
login() {
  this.loading = true;
  this.error = null;
  this.authService.login(this.email, this.password).subscribe({
    next: (res) => {
      this.loading = false;
      this.toastr.success('Login successful');
      this.router.navigate(['/dashboard']);
    },
    error: (err) => {
      this.loading = false;
      this.error = err.message;
      this.toastr.error('Login failed');
    }
  });
}

// documents.component.ts
loadDocuments() {
  this.loading = true;
  this.error = null;
  this.docService.getDocuments().subscribe({
    next: (res) => {
      this.loading = false;
      this.data = res;
      this.toastr.success('Documents loaded');
    },
    error: (err) => {
      this.loading = false;
      this.error = err.message;
      this.toastr.error('Failed to load documents');
    }
  });
}

// Same pattern repeated 10+ times!
```

✅ **GOOD - Abstracted Pattern:**
```typescript
// Create a reusable handler
export class ApiHandler {
  handleRequest<T>(
    request: Observable<T>,
    onSuccess: (data: T) => void,
    onError?: (error: any) => void
  ) {
    this.loading.set(true);
    this.error.set(null);

    request.pipe(
      finalize(() => this.loading.set(false)),
      catchError(err => {
        this.error.set(err.message);
        this.toastr.error(err.message);
        onError?.(err);
        return of(null);
      })
    ).subscribe(data => {
      if (data) {
        this.toastr.success('Success');
        onSuccess(data);
      }
    });
  }
}

// Now components are clean:
export class AuthComponent {
  constructor(private handler: ApiHandler, private authService: AuthService) {}

  login() {
    this.handler.handleRequest(
      this.authService.login(this.email, this.password),
      (res) => this.router.navigate(['/dashboard'])
    );
  }
}

export class DocumentsComponent {
  constructor(private handler: ApiHandler, private docService: DocumentService) {}

  loadDocuments() {
    this.handler.handleRequest(
      this.docService.getDocuments(),
      (docs) => this.documents = docs
    );
  }
}
```

---

### **Method 3: KISS Principle (Keep It Simple, Stupid)**

❌ **BAD - Over-engineered:**
```typescript
export class ComplexNotificationService {
  private strategies: Map<string, NotificationStrategy> = new Map();
  private decorators: NotificationDecorator[] = [];
  private middlewares: NotificationMiddleware[] = [];
  private cache: NotificationCache;
  private queue: PriorityQueue<Notification>;
  private threadPool: ThreadPool;
  
  constructor(
    private config: NotificationConfig,
    private logger: Logger,
    private metrics: MetricsCollector,
    private cache: CacheManager,
    private eventBus: EventBus,
    private messageQueue: MessageQueue
  ) { }
  
  async notifyAsync() { /* 100 lines of complex logic */ }
}
```

✅ **GOOD - Simple & Clear:**
```typescript
export class NotificationService {
  constructor(
    private toastr: ToastrService,
    private logger: Logger
  ) {}

  success(message: string) {
    this.toastr.success(message);
    this.logger.info(message);
  }

  error(message: string) {
    this.toastr.error(message);
    this.logger.error(message);
  }
}
```

**Rule:** If a junior developer can't understand it in 5 minutes, it's too complex.

---

## **PART 3: Step-by-Step Code Review Process**

### **Step 1: Automated Analysis (Tools)**

#### **Tool 1: ESLint - Catch Syntax Issues**
```bash
npm install --save-dev eslint

# Check code
npx eslint src/

# Auto-fix issues
npx eslint src/ --fix
```

**Common issues found:**
- ❌ `any` type usage
- ❌ Unused variables
- ❌ Missing semicolons
- ❌ Incorrect naming conventions

---

#### **Tool 2: TypeScript Strict Mode - Type Safety**
```json
// tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true
  }
}
```

---

#### **Tool 3: SonarQube - Code Quality**
```bash
npm install -g sonarqube-scanner

# Run analysis
sonar-scanner \
  -Dsonar.projectKey=egy-passport \
  -Dsonar.host.url=http://localhost:9000
```

**Reports on:**
- Code smells
- Bugs
- Security vulnerabilities
- Duplication
- Test coverage

---

### **Step 2: Manual Code Review Checklist**

Create `CODE_REVIEW_CHECKLIST.md`:

```markdown
# Code Review Checklist

## Architecture & Design
- [ ] Follows SOLID principles
- [ ] No circular dependencies
- [ ] Clear separation of concerns
- [ ] No hardcoded values/URLs
- [ ] Uses environment configuration
- [ ] Follows project structure

## Performance
- [ ] No N+1 queries
- [ ] Proper pagination for lists
- [ ] Lazy loading implemented
- [ ] OnPush change detection where possible
- [ ] Memory leaks checked (unsubscribe/takeUntilDestroyed)

## Security
- [ ] No sensitive data in console.log
- [ ] No XSS vulnerabilities (sanitize HTML)
- [ ] SQL injection prevention (if backend)
- [ ] CSRF tokens present
- [ ] Authentication checks on protected routes
- [ ] No hardcoded API keys

## Testing
- [ ] Unit tests exist
- [ ] >80% code coverage
- [ ] Error cases tested
- [ ] Edge cases tested
- [ ] Mocks/stubs used properly

## Accessibility
- [ ] ARIA labels present
- [ ] Keyboard navigation works
- [ ] Color contrast sufficient
- [ ] Alt text on images

## Error Handling
- [ ] Try-catch blocks present
- [ ] Error messages user-friendly
- [ ] Error logging implemented
- [ ] Graceful degradation

## Code Quality
- [ ] Naming is clear and descriptive
- [ ] Functions have single responsibility
- [ ] Maximum 20 lines per function
- [ ] Comments explain "why", not "what"
- [ ] No TODO comments left
- [ ] DRY principle followed

## Dependencies
- [ ] No unnecessary dependencies
- [ ] Versions pinned correctly
- [ ] No security vulnerabilities (npm audit)
- [ ] License compatible
```

---

### **Step 3: Detailed Review Process**

#### **Review 1: Big Picture (10 min)**
```
Questions to ask:
1. Does this solve the problem?
2. Is the approach correct?
3. Are there better solutions?
4. Does it fit the architecture?
```

#### **Review 2: Design (15 min)**
```
Questions to ask:
1. Is code structure logical?
2. Are responsibilities separated?
3. Is code reusable?
4. Are design patterns used correctly?
```

#### **Review 3: Implementation (20 min)**
```
Questions to ask:
1. Is code readable?
2. Are there edge cases?
3. Are there performance issues?
4. Are there security issues?
```

#### **Review 4: Testing (10 min)**
```
Questions to ask:
1. Are there adequate tests?
2. Do tests cover edge cases?
3. Is error handling tested?
4. Is test code clean?
```

---

## **PART 4: Common Issues & How to Fix Them**

### **Issue 1: Memory Leaks from Subscriptions**

❌ **BAD:**
```typescript
export class DocumentsComponent implements OnInit {
  private documentService = inject(DocumentService);

  ngOnInit() {
    this.documentService.getDocuments().subscribe(docs => {
      console.log(docs); // Subscription never cleaned up!
    });
  }
}
```

**Why it's bad:** Component destroyed but subscription still active → memory leak

✅ **FIX 1: Manual Unsubscribe**
```typescript
export class DocumentsComponent implements OnInit, OnDestroy {
  private documentService = inject(DocumentService);
  private subscription: Subscription;

  ngOnInit() {
    this.subscription = this.documentService.getDocuments().subscribe(docs => {
      console.log(docs);
    });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe(); // Clean up
  }
}
```

✅ **FIX 2: takeUntilDestroyed (Better)**
```typescript
export class DocumentsComponent implements OnInit {
  private documentService = inject(DocumentService);
  private destroyRef = inject(DestroyRef);

  ngOnInit() {
    this.documentService.getDocuments()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(docs => {
        console.log(docs); // Auto-cleans up!
      });
  }
}
```

---

### **Issue 2: No Error Handling**

❌ **BAD:**
```typescript
login() {
  this.authService.login(email, password).subscribe(
    (res) => this.router.navigate(['/home'])
    // No error handler!
  );
}
```

**Why it's bad:** If request fails, user sees nothing. No feedback.

✅ **GOOD:**
```typescript
login() {
  this.authService.login(email, password).pipe(
    catchError(error => {
      this.toastr.error('Login failed: ' + error.message);
      this.logger.error('Login error:', error);
      return of(null);
    }),
    finalize(() => this.loading.set(false))
  ).subscribe(res => {
    if (res) {
      this.router.navigate(['/home']);
    }
  });
}
```

---

### **Issue 3: Mixing Business Logic in Components**

❌ **BAD:**
```typescript
export class ProfileComponent {
  updateProfile() {
    const userData = { /* ... */ };
    
    // Business logic in component!
    if (userData.age < 18) {
      throw new Error('Must be 18+');
    }
    
    if (userData.email.indexOf('@') === -1) {
      throw new Error('Invalid email');
    }
    
    this.http.post('/api/profile', userData).subscribe(...);
  }
}
```

✅ **GOOD:**
```typescript
// Business logic in service
export class UserValidator {
  validateAge(age: number): boolean {
    return age >= 18;
  }

  validateEmail(email: string): boolean {
    return email.includes('@');
  }
}

// Component only handles UI
export class ProfileComponent {
  constructor(private validator: UserValidator) {}

  updateProfile() {
    const userData = { /* ... */ };
    
    if (!this.validator.validateAge(userData.age)) {
      this.toastr.error('Must be 18+');
      return;
    }
    
    if (!this.validator.validateEmail(userData.email)) {
      this.toastr.error('Invalid email');
      return;
    }
    
    this.userService.updateProfile(userData).subscribe(...);
  }
}
```

---

### **Issue 4: Type Safety - Using `any`**

❌ **BAD:**
```typescript
export class DocumentService {
  getDocuments(): Observable<any> { // ← Loses type info!
    return this.http.get('/api/documents');
  }
}

// Later, no autocomplete, no error checking
documents.forEach(doc => {
  console.log(doc.titleeeeee); // Typo! Compiler can't catch it
});
```

✅ **GOOD:**
```typescript
export interface Document {
  id: string;
  title: string;
  status: 'verified' | 'pending' | 'rejected';
}

export class DocumentService {
  getDocuments(): Observable<Document[]> { // ← Strong typing
    return this.http.get<Document[]>('/api/documents');
  }
}

// Now TypeScript catches errors:
documents.forEach(doc => {
  console.log(doc.titleeeeee); // ❌ Error! Property 'titleeeeee' doesn't exist
});
```

---

## **PART 5: Review Checklist for Your Project**

### **Quick Scan (5 minutes)**

```bash
# 1. Check for hardcoded URLs
grep -r "http://" src/app --include="*.ts" | grep -v environment

# 2. Check for 'any' types
grep -r ": any" src/app --include="*.ts"

# 3. Check for console.log (should not be in production code)
grep -r "console\\.log" src/app --include="*.ts" | grep -v ".spec.ts"

# 4. Check for TODO comments
grep -r "TODO\|FIXME\|HACK" src/app --include="*.ts"

# 5. Check for unsubscribed observables
grep -r "\.subscribe(" src/app --include="*.ts" | wc -l
```

---

### **Medium Scan (20 minutes)**

```bash
# Run TypeScript compiler in strict mode
npx tsc --noEmit --strict

# Run ESLint
npx eslint src/

# Check for unused variables
npx tsc --noUnusedLocals --noEmit

# Check test coverage
ng test --code-coverage
```

---

### **Full Review (1 hour)**

1. **Architecture Review**
   - Check folder structure
   - Verify separation of concerns
   - Check circular dependencies

2. **Code Quality**
   - Review largest files (>300 lines = too big)
   - Check cyclomatic complexity
   - Review naming conventions

3. **Testing**
   - Check test coverage
   - Review test quality
   - Check for edge cases

4. **Security**
   - Check for hardcoded secrets
   - Check for XSS vulnerabilities
   - Check for CSRF protection

5. **Performance**
   - Check for N+1 queries
   - Check change detection strategy
   - Check for memory leaks

---

## **PART 6: Code Review Standards Document**

Create `.github/code-review-standards.md`:

```markdown
# Code Review Standards

## What We Review

### MUST HAVE (Blocking)
- [ ] No hardcoded URLs/API keys
- [ ] No `any` types
- [ ] Tests written (>80% coverage)
- [ ] No security vulnerabilities
- [ ] No memory leaks

### SHOULD HAVE (Nice to Have)
- [ ] Follows SOLID principles
- [ ] DRY principle applied
- [ ] Performance optimized
- [ ] Accessibility considered

### COMMENTS ONLY (FYI)
- [ ] Style preferences
- [ ] Nice-to-have refactoring

## How to Request Review

1. Push branch
2. Create Pull Request
3. Add checklist
4. Request reviewers
5. Wait for approval

## How to Review

1. Read description
2. Check automated tests (ESLint, TS, etc)
3. Review code manually
4. Leave constructive comments
5. Approve or request changes

## Approving Code

- Can approve if:
  - All automated checks pass
  - No blocking issues found
  - Code is understandable

- Cannot approve if:
  - Tests failing
  - Hardcoded values present
  - Security issues found
  - Memory leaks detected
```

---

## **SUMMARY - Review Methodology Flow**

```
CODE SUBMITTED
    ↓
[AUTOMATED] Run ESLint + TypeScript + Tests
    ↓
[AUTOMATED] Check for hardcoded values
    ↓
[AUTOMATED] Check code coverage
    ↓
[MANUAL] Read PR description & understand goal
    ↓
[MANUAL] Review architecture & design
    ↓
[MANUAL] Review implementation & edge cases
    ↓
[MANUAL] Check error handling & testing
    ↓
[DECISION]
  ✅ APPROVE - All checks passed
  ❌ REQUEST CHANGES - Issues found
  💬 COMMENT - Suggestions/questions
```

---

## **Best Practices Summary**

| Best Practice | Why | How |
|---|---|---|
| **Use environment config** | Single source of truth | `environment.ts` for all URLs/keys |
| **Avoid `any` type** | Type safety | Use `interface`/`type` instead |
| **Clean up subscriptions** | Prevent memory leaks | Use `takeUntilDestroyed()` |
| **Separate concerns** | Maintainability | One responsibility per class |
| **Handle errors** | User experience | Try-catch + error UI |
| **Write tests** | Reliability | >80% code coverage |
| **Follow SOLID** | Extensibility | S-O-L-I-D principles |
| **Avoid duplication** | DRY principle | Extract common code |
| **Keep it simple** | Readability | KISS principle |
| **Secure sensitive data** | Security | No secrets in code |
