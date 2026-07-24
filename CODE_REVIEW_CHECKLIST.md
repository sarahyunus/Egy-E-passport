# Code Review Checklist - Quick Reference

## ⚡ 5-Minute Quick Scan

- [ ] **No hardcoded URLs** - All URLs in `environment.ts`
- [ ] **No hardcoded API keys** - All secrets in environment/vault
- [ ] **No `any` type** - All types properly defined with `interface`/`type`
- [ ] **Subscriptions cleaned up** - Using `takeUntilDestroyed()` or unsubscribe
- [ ] **Error handling present** - Try-catch/catchError operators
- [ ] **No console.log** - Only in dev/debug code
- [ ] **No TODO comments** - All completed or tracked in issues
- [ ] **Naming is clear** - Variables/functions have descriptive names
- [ ] **Functions are small** - <20 lines each
- [ ] **No commented-out code** - Delete or explain why it's there

---

## 🔍 20-Minute Standard Review

### Architecture (5 min)
- [ ] Follows project structure
- [ ] No circular dependencies
- [ ] Proper separation of concerns
- [ ] Uses services for business logic
- [ ] Components only handle UI

### Type Safety (3 min)
- [ ] No `any` types used
- [ ] Return types specified
- [ ] Parameters properly typed
- [ ] Interfaces/types defined for data

### Performance (3 min)
- [ ] No N+1 queries
- [ ] Change detection optimized (OnPush)
- [ ] Lazy loading for large lists
- [ ] No unnecessary re-renders
- [ ] Memory leaks prevented

### Security (3 min)
- [ ] No hardcoded secrets
- [ ] Input sanitized (no XSS)
- [ ] CSRF tokens present (if backend)
- [ ] No sensitive data logged
- [ ] Authentication checks on routes

### Testing (3 min)
- [ ] Unit tests present
- [ ] Edge cases tested
- [ ] Error cases tested
- [ ] Mocks/stubs used properly
- [ ] >80% coverage

### Error Handling (2 min)
- [ ] API errors handled
- [ ] User-friendly error messages
- [ ] Logging implemented
- [ ] Graceful degradation

### Code Quality (1 min)
- [ ] Naming conventions followed
- [ ] SOLID principles applied
- [ ] DRY principle followed
- [ ] Comments explain "why"

---

## 🕐 60-Minute Deep Review

### Everything above, PLUS:

#### Readability
- [ ] Functions have single purpose
- [ ] Nesting < 3 levels deep
- [ ] Early returns used
- [ ] No "magic numbers"
- [ ] Constants defined for repeated values

#### Maintainability
- [ ] Similar patterns used across codebase
- [ ] No duplicated logic
- [ ] Abstracted common functionality
- [ ] Clear documentation
- [ ] Easy to debug

#### Dependencies
- [ ] No unnecessary imports
- [ ] Dependencies properly injected
- [ ] No tight coupling
- [ ] Observable chains clear

#### Edge Cases
- [ ] Empty arrays handled
- [ ] Null/undefined handled
- [ ] Network failures handled
- [ ] User cancellations handled
- [ ] Timeout cases handled

#### Accessibility
- [ ] ARIA labels present
- [ ] Keyboard navigation works
- [ ] Color contrast sufficient
- [ ] Alt text on images
- [ ] Focus management

#### Documentation
- [ ] Code comments present
- [ ] API documented
- [ ] Complex logic explained
- [ ] README updated
- [ ] Examples provided

---

## 🚨 Red Flags (Auto-Reject)

```
❌ Any hardcoded URLs/API keys
❌ No error handling on API calls
❌ Memory leaks (unsubscribed observables)
❌ Security vulnerabilities
❌ No unit tests
❌ Using 'any' type
❌ Circular dependencies
❌ >300 lines per file
❌ >20 lines per function
❌ No input validation
```

---

## ✅ Green Flags (Good to See)

```
✅ TypeScript strict mode
✅ >80% test coverage
✅ Proper error boundaries
✅ Environment configuration
✅ Loading/error states
✅ Accessibility features
✅ Performance optimized
✅ Security hardened
✅ Well-documented
✅ Clear commit messages
```

---

## 📝 Comment Templates

### When Asking for Changes

```
// Bad Code
function updateUser(u: any) {
  const url = 'https://api.example.com/users';
  return fetch(url, { method: 'PUT', body: u });
}

// Your Comment
🔴 CHANGE REQUIRED:
1. Replace hardcoded URL with `environment.baseApiUrl`
2. Use strong typing instead of `any`
3. Add error handling with catchError()
4. Add loading state during request

Example:
export class UserService {
  updateUser(user: User): Observable<User> {
    return this.http.put<User>(
      `${environment.baseApiUrl}/users`,
      user
    ).pipe(
      catchError(err => {
        this.toastr.error('Failed to update user');
        return throwError(() => err);
      })
    );
  }
}
```

### When Suggesting Improvements

```
// Current Code
const users = [];
for (let i = 0; i < data.length; i++) {
  users.push(data[i].name);
}

// Your Comment
💡 SUGGESTION:
Consider using .map() for cleaner code:
const users = data.map(d => d.name);
```

### When Approving

```
✅ APPROVED
Great work! Code is clean, well-tested, and follows best practices.

Highlights:
- Good separation of concerns
- Comprehensive error handling
- Tests cover edge cases
- Security hardened
```

---

## 🔧 Review Tools to Use

### Pre-commit Checks
```bash
npm run lint
npm run build
npm run test
```

### Manual Checks
```bash
# Find hardcoded URLs
grep -r "https://" src/ --include="*.ts" | grep -v environment

# Find 'any' types
grep -r ": any\|: any;" src/ --include="*.ts"

# Find unhandled subscriptions
grep -r "\.subscribe" src/ --include="*.ts" | grep -v takeUntilDestroyed

# Find TODO comments
grep -r "TODO\|FIXME" src/ --include="*.ts"

# Check test coverage
ng test --code-coverage
```

---

## 📊 Review Metrics

Track these metrics over time:

| Metric | Target | Tool |
|--------|--------|------|
| Code Coverage | >80% | `ng test --code-coverage` |
| Cyclomatic Complexity | <10 per function | SonarQube |
| Code Duplication | <3% | SonarQube |
| Security Issues | 0 | npm audit, SonarQube |
| Performance Score | >90 | Lighthouse |
| Accessibility Score | >95 | axe, Lighthouse |

---

## 🎯 Review Decision Flow

```
Does it build without errors?
├─ NO → Request: "Fix build errors"
└─ YES → Continue

Are tests passing?
├─ NO → Request: "Fix failing tests"
└─ YES → Continue

Does it have security issues?
├─ YES → Request: "Fix security issues"
└─ NO → Continue

Are there hardcoded values?
├─ YES → Request: "Use environment config"
└─ NO → Continue

Is code coverage >80%?
├─ NO → Request: "Add more tests"
└─ YES → Continue

Are there `any` types?
├─ YES → Request: "Add proper types"
└─ NO → Continue

Is it SOLID compliant?
├─ MOSTLY NO → Comment: "Consider refactoring"
└─ YES → Continue

Is it readable and maintainable?
├─ NO → Request: "Refactor for clarity"
└─ YES → Continue

✅ APPROVE
```

---

## 🏁 Final Checklist Before Merge

- [ ] All GitHub checks passed
- [ ] Code reviewed by at least 2 people
- [ ] Tests passing with >80% coverage
- [ ] No security vulnerabilities
- [ ] No hardcoded secrets
- [ ] Documentation updated
- [ ] Performance acceptable
- [ ] Accessibility requirements met
- [ ] No console errors in browser
- [ ] Merge conflict resolved
- [ ] Branch up to date with main
- [ ] Commit messages are clear

---

## 📚 Reference Documents

- [CODE_REVIEW_GUIDE.md](./CODE_REVIEW_GUIDE.md) - Full guide
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Project architecture
- Contributing Guidelines (in GitHub)
- SOLID Principles Reference
- Angular Best Practices
