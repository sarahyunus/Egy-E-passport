# Code Review Process - Visual Guide

## High-Level Review Process

```
┌─────────────────────────────────────────────────────────────────┐
│                   DEVELOPER STARTS CODING                        │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│               1. AUTOMATED CHECKS (Pre-commit)                   │
│  • ESLint - Style & syntax issues                              │
│  • TypeScript - Type errors                                    │
│  • Unit tests - Must pass                                      │
│  • Code coverage - >80% required                               │
└────────────────────────────┬────────────────────────────────────┘
                             │
                  ┌──────────┴──────────┐
                  │                     │
           ❌ FAILED              ✅ PASSED
                  │                     │
          Fix issues and         Commit to branch
          push again                    │
                  │                     │
                  └─────────────┬───────┘
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│          2. CREATE PULL REQUEST / MERGE REQUEST                  │
│  • Add description                                              │
│  • Link to issue                                                │
│  • Add reviewers                                                │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│        3. GITHUB CHECKS (Auto-run on PR creation)                │
│  • Build - Must succeed                                         │
│  • Tests - All must pass                                        │
│  • Coverage - Must maintain >80%                                │
│  • SonarQube - Code quality scan                                │
└────────────────────────────┬────────────────────────────────────┘
                             │
                  ┌──────────┴──────────┐
                  │                     │
           ❌ FAILED              ✅ PASSED
                  │                     │
          Fix & push again     Wait for reviewers
                  │                     │
                  └─────────────┬───────┘
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│            4. MANUAL CODE REVIEW (5-60 min)                      │
│  • Read description & understand goal                           │
│  • Check architecture & design                                  │
│  • Review implementation                                        │
│  • Check testing & error handling                               │
│  • Look for security issues                                     │
│  • Consider performance impact                                  │
└────────────────────────────┬────────────────────────────────────┘
                             │
           ┌─────────────────┼─────────────────┐
           │                 │                 │
      ❌ CHANGES        💬 COMMENTS        ✅ APPROVE
      REQUESTED                            
           │                 │                 │
    Fix issues             Respond to      Ready to
    & push again          feedback         merge!
           │                                  │
           └──────────────────┬───────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│        5. FINAL APPROVAL (Need 2+ reviews)                       │
│  • All reviewers approved                                       │
│  • All comments resolved                                        │
│  • All checks passing                                           │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│              6. MERGE TO MAIN / PRODUCTION                        │
│  • Squash commits (keep history clean)                          │
│  • Delete feature branch                                        │
│  • Deploy to staging (if automated)                             │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
        ✅ FEATURE SUCCESSFULLY MERGED & DEPLOYED
```

---

## Detailed Review Workflow for Each Reviewer

```
REVIEWER OPENS PR
       │
       ▼
┌───────────────────────────────────┐
│ STEP 1: UNDERSTAND THE CHANGE     │
│ (3 minutes)                       │
├───────────────────────────────────┤
│ • Read PR title & description     │
│ • Check linked issues/tickets     │
│ • Look at affected files list     │
└───────────┬───────────────────────┘
            │
            ▼
┌───────────────────────────────────┐
│ STEP 2: CHECK AUTOMATED TESTS     │
│ (2 minutes)                       │
├───────────────────────────────────┤
│ ✅ Are all GitHub checks passing? │
│ ❌ If not, request fixes          │
└───────────┬───────────────────────┘
            │
       ┌────┴────┐
       │          │
      ❌ FAIL    ✅ PASS
       │          │
      EXIT      Continue
       │          │
       └────┬─────┘
            ▼
┌───────────────────────────────────┐
│ STEP 3: ARCHITECTURE REVIEW       │
│ (10 minutes)                      │
├───────────────────────────────────┤
│ • Does it fit project structure?  │
│ • SOLID principles followed?      │
│ • Any design red flags?           │
│ • Is approach correct?            │
└───────────┬───────────────────────┘
            │
       ┌────┴────┐
       │          │
    ❌ BAD      ✅ GOOD
       │          │
   Comment     Continue
       │          │
       └────┬─────┘
            ▼
┌───────────────────────────────────┐
│ STEP 4: IMPLEMENTATION REVIEW     │
│ (20 minutes)                      │
├───────────────────────────────────┤
│ • Read code line by line          │
│ • Check for edge cases            │
│ • Look for performance issues     │
│ • Check security implications     │
│ • Error handling present?         │
│ • Memory leaks?                   │
└───────────┬───────────────────────┘
            │
    ┌───────┼───────┐
    │       │       │
 ❌ ISSUES 💬 Q's  ✅ GOOD
    │       │       │
    │       │       │
    └───────┼───────┘
            │
            ▼
┌───────────────────────────────────┐
│ STEP 5: TESTING REVIEW            │
│ (5 minutes)                       │
├───────────────────────────────────┤
│ • Are there unit tests?           │
│ • Coverage > 80%?                 │
│ • Error cases tested?             │
│ • Edge cases tested?              │
└───────────┬───────────────────────┘
            │
       ┌────┴────┐
       │          │
    ❌ NO       ✅ YES
       │          │
   Request      Continue
   tests         │
       │          │
       └────┬─────┘
            ▼
┌───────────────────────────────────┐
│ STEP 6: DECIDE & COMMENT          │
│ (2 minutes)                       │
├───────────────────────────────────┤
│ IF issues found:                  │
│ ❌ "REQUEST CHANGES"              │
│    (Explain what to fix)          │
│                                   │
│ IF suggestions only:              │
│ 💬 "COMMENT"                      │
│    (Ask questions/suggestions)    │
│                                   │
│ IF all good:                      │
│ ✅ "APPROVE"                      │
│    (Ready to merge)               │
└───────────┬───────────────────────┘
            │
            ▼
REVIEW SUBMITTED
```

---

## Review Decision Tree

```
                    CODE REVIEW STARTED
                            │
                            ▼
                  ┌──────────────────────┐
                  │ Does it build?       │
                  │ npm run build OK?    │
                  └──────┬──────┬────────┘
                         │      │
                        NO     YES
                         │      │
                    ❌ REJECT  │
                         │      ▼
                         │   ┌──────────────────────┐
                         │   │ Do tests pass?       │
                         │   │ ng test passed?      │
                         │   └──────┬──────┬────────┘
                         │          │      │
                         │         NO     YES
                         │          │      │
                         │     ❌ REJECT  │
                         │          │      ▼
                         │          │   ┌──────────────────────┐
                         │          │   │ Coverage > 80%?      │
                         │          │   └──────┬──────┬────────┘
                         │          │          │      │
                         │          │         NO     YES
                         │          │          │      │
                         │          │     ❌ REJECT  │
                         │          │          │      ▼
                         │          │          │   ┌──────────────────────┐
                         │          │          │   │ Hardcoded URLs?      │
                         │          │          │   │ API keys exposed?    │
                         │          │          │   │ SQL injection risk?  │
                         │          │          │   └──────┬──────┬────────┘
                         │          │          │          │      │
                         │          │          │         YES     NO
                         │          │          │          │      │
                         │          │          │    ❌ REJECT   │
                         │          │          │          │      ▼
                         │          │          │          │   ┌──────────────────────┐
                         │          │          │          │   │ No 'any' types?      │
                         │          │          │          │   │ Proper error         │
                         │          │          │          │   │ handling?            │
                         │          │          │          │   │ Memory leaks?        │
                         │          │          │          │   └──────┬──────┬────────┘
                         │          │          │          │          │      │
                         │          │          │          │         YES     NO
                         │          │          │          │          │      │
                         │          │          │          │    ❌ REQUEST    │
                         │          │          │          │     CHANGES     │
                         │          │          │          │          │      ▼
                         │          │          │          │          │   ┌──────────────────────┐
                         │          │          │          │          │   │ Follows SOLID?       │
                         │          │          │          │          │   │ DRY principle?       │
                         │          │          │          │          │   │ KISS principle?      │
                         │          │          │          │          │   └──────┬──────┬────────┘
                         │          │          │          │          │          │      │
                         │          │          │          │          │         MOSTLY   MOSTLY
                         │          │          │          │          │          GOOD    GOOD
                         │          │          │          │          │          │        │
                         │          │          │          │          │          ▼        ▼
                         │          │          │          │          │    💬 COMMENT  ✅ APPROVE
                         │          │          │          │          │
                         └──────────┴──────────┴──────────┴──────────┘
                                             │
                                    SEND REVIEW
```

---

## What Each Review Status Means

### ❌ REQUEST CHANGES
**Definition:** Critical issues found, must be fixed before merge

**When to use:**
- Security vulnerabilities
- Type safety issues (`any` types)
- Memory leaks
- Test failures
- Hardcoded secrets
- Breaking architectural rules

**Example comment:**
```
❌ REQUEST CHANGES:

1. Replace hardcoded URL with environment config
   - See environment.ts for centralized config

2. Add error handling to HTTP calls
   - Currently empty error handler will cause silent failures

3. Add unit tests for edge cases
   - Coverage must be >80%

Please fix these and push again.
```

---

### 💬 COMMENTS / SUGGESTIONS
**Definition:** Minor issues or suggestions, not blocking

**When to use:**
- Performance optimization ideas
- Refactoring suggestions
- Questions about approach
- Style preferences
- Nice-to-have improvements

**Example comment:**
```
💬 SUGGESTION:

This could be refactored using .map() instead of for loop:

Current:
const users = [];
for (let i = 0; i < data.length; i++) {
  users.push(data[i].name);
}

Suggested:
const users = data.map(d => d.name);

This is more readable and performant. What do you think?
```

---

### ✅ APPROVE
**Definition:** Code ready to merge

**When to use:**
- All automated checks pass
- No security issues found
- Tests adequate and passing
- Code follows standards
- Design is sound
- No blocking issues

**Example comment:**
```
✅ APPROVED

Great work! This PR is well-written and maintainable.

Highlights:
✅ Proper error handling throughout
✅ Strong typing, no 'any' usage
✅ Good test coverage (87%)
✅ Memory leaks prevented with takeUntilDestroyed
✅ Clean separation of concerns
✅ Security hardened (no hardcoded secrets)

Ready to merge!
```

---

## Common Review Comments

### Security Issues
```
🔴 SECURITY ISSUE:
Hardcoded API key found. This is a security risk.

Fix: Move to environment variables or vault
File: src/app/services/api.service.ts:15
```

### Performance Issues
```
⚡ PERFORMANCE:
This N+1 query pattern will cause performance issues with large datasets.

Instead of looping and calling API for each item,
fetch all data in one request.
```

### Memory Leaks
```
💾 MEMORY LEAK:
Observable subscriptions not cleaned up. Component destroyed
but subscriptions remain active.

Fix: Use takeUntilDestroyed() or unsubscribe in ngOnDestroy
Docs: Angular Memory Management
```

### Type Safety
```
📝 TYPE SAFETY:
Using 'any' type loses all type checking benefits.

Instead of:
getData(data: any): Observable<any>

Use:
getData(data: User): Observable<UserResponse>
```

### Testing
```
🧪 TESTING:
Missing unit tests for error scenarios.
At least 80% code coverage required.

What happens when:
- API request times out?
- Network error occurs?
- Invalid data returned?
```

---

## Review Time Estimates

| Task | Time | Who | Automation |
|------|------|-----|-----------|
| Automated checks | 2 min | Bot | GitHub Actions |
| Big picture review | 5 min | Junior | Manual |
| Architecture check | 10 min | Senior | ESLint |
| Implementation | 20 min | Mid-level | TypeScript |
| Testing validation | 5 min | QA | Coverage tools |
| Security check | 10 min | Security | SonarQube |
| Final decision | 2 min | Reviewer | Manual |
| **TOTAL** | **54 min** | **Mix** | **Hybrid** |

---

## Best Reviewer Practices

✅ **DO:**
- Be constructive and helpful
- Explain the "why"
- Suggest solutions
- Ask questions if unclear
- Praise good code
- Consider developer's experience level
- Give actionable feedback

❌ **DON'T:**
- Be rude or dismissive
- Nitpick style without reason
- Approve without reading
- Block on personal preferences
- Request changes without explanation
- Hold up merges unnecessarily
- Ignore suggestions from author
