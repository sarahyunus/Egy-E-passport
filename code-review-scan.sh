#!/bin/bash

# Code Review Scanner - Automatically finds common issues
# Usage: bash code-review-scan.sh

echo "🔍 Code Review Scanner Starting..."
echo "================================="
echo ""

PROJECT_ROOT=$(pwd)
ISSUES_FOUND=0

# Colors
RED='\033[0;31m'
YELLOW='\033[1;33m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# ──────────────────────────────────────────────────────
# 1. HARDCODED URLS
# ──────────────────────────────────────────────────────
echo -e "${BLUE}[1/10] Checking for hardcoded URLs...${NC}"
HARDCODED_URLS=$(grep -r "https://" src/app --include="*.ts" | grep -v "environment" | grep -v ".spec.ts" | grep -v "mock" | grep -v "//")
if [ -n "$HARDCODED_URLS" ]; then
    echo -e "${RED}❌ Found hardcoded URLs:${NC}"
    echo "$HARDCODED_URLS" | head -5
    ISSUES_FOUND=$((ISSUES_FOUND + 1))
else
    echo -e "${GREEN}✅ No hardcoded URLs found${NC}"
fi
echo ""

# ──────────────────────────────────────────────────────
# 2. 'ANY' TYPE USAGE
# ──────────────────────────────────────────────────────
echo -e "${BLUE}[2/10] Checking for 'any' type usage...${NC}"
ANY_TYPES=$(grep -r ": any" src/app --include="*.ts" | grep -v ".spec.ts" | grep -v "environment")
if [ -n "$ANY_TYPES" ]; then
    echo -e "${RED}❌ Found 'any' type usage:${NC}"
    echo "$ANY_TYPES" | head -5
    ISSUES_FOUND=$((ISSUES_FOUND + 1))
else
    echo -e "${GREEN}✅ No 'any' type usage found${NC}"
fi
echo ""

# ──────────────────────────────────────────────────────
# 3. UNSUBSCRIBED OBSERVABLES
# ──────────────────────────────────────────────────────
echo -e "${BLUE}[3/10] Checking for unsubscribed observables...${NC}"
SUBS=$(grep -r "\.subscribe(" src/app --include="*.ts" | grep -v ".spec.ts" | grep -v "takeUntilDestroyed" | wc -l)
if [ "$SUBS" -gt 0 ]; then
    echo -e "${YELLOW}⚠️  Found $SUBS subscribe() calls without takeUntilDestroyed${NC}"
    grep -r "\.subscribe(" src/app --include="*.ts" | grep -v ".spec.ts" | grep -v "takeUntilDestroyed" | head -3
    ISSUES_FOUND=$((ISSUES_FOUND + 1))
else
    echo -e "${GREEN}✅ All subscriptions properly cleaned${NC}"
fi
echo ""

# ──────────────────────────────────────────────────────
# 4. HARDCODED API KEYS/SECRETS
# ──────────────────────────────────────────────────────
echo -e "${BLUE}[4/10] Checking for hardcoded secrets...${NC}"
SECRETS=$(grep -r "api[_-]*key\|secret\|password\|token" src/app --include="*.ts" | grep -v "environment" | grep -v ".spec.ts" | grep -v "mock" | grep -v "localStorage" | grep -v "//" | head -5)
if [ -n "$SECRETS" ]; then
    echo -e "${RED}❌ Potential hardcoded secrets found:${NC}"
    echo "$SECRETS"
    ISSUES_FOUND=$((ISSUES_FOUND + 1))
else
    echo -e "${GREEN}✅ No obvious hardcoded secrets${NC}"
fi
echo ""

# ──────────────────────────────────────────────────────
# 5. TODO/FIXME COMMENTS
# ──────────────────────────────────────────────────────
echo -e "${BLUE}[5/10] Checking for TODO/FIXME comments...${NC}"
TODOS=$(grep -r "TODO\|FIXME\|HACK" src/app --include="*.ts" | grep -v ".spec.ts")
if [ -n "$TODOS" ]; then
    echo -e "${YELLOW}⚠️  Found TODO/FIXME comments:${NC}"
    echo "$TODOS" | head -5
else
    echo -e "${GREEN}✅ No TODO/FIXME comments${NC}"
fi
echo ""

# ──────────────────────────────────────────────────────
# 6. CONSOLE.LOG STATEMENTS
# ──────────────────────────────────────────────────────
echo -e "${BLUE}[6/10] Checking for console.log statements...${NC}"
LOGS=$(grep -r "console\.log" src/app --include="*.ts" | grep -v ".spec.ts" | grep -v "mock")
if [ -n "$LOGS" ]; then
    echo -e "${YELLOW}⚠️  Found console.log statements:${NC}"
    echo "$LOGS" | head -5
else
    echo -e "${GREEN}✅ No console.log statements${NC}"
fi
echo ""

# ──────────────────────────────────────────────────────
# 7. LARGE FILES (>300 lines)
# ──────────────────────────────────────────────────────
echo -e "${BLUE}[7/10] Checking for large files...${NC}"
LARGE_FILES=$(find src/app -name "*.ts" -type f | while read f; do
    LINES=$(wc -l < "$f")
    if [ "$LINES" -gt 300 ]; then
        echo "$f ($LINES lines)"
    fi
done)
if [ -n "$LARGE_FILES" ]; then
    echo -e "${YELLOW}⚠️  Found large files (>300 lines):${NC}"
    echo "$LARGE_FILES"
else
    echo -e "${GREEN}✅ No files exceed 300 lines${NC}"
fi
echo ""

# ──────────────────────────────────────────────────────
# 8. COMMENTED OUT CODE
# ──────────────────────────────────────────────────────
echo -e "${BLUE}[8/10] Checking for commented code...${NC}"
COMMENTED=$(grep -r "^\s*//.*=" src/app --include="*.ts" | grep -v ".spec.ts" | wc -l)
if [ "$COMMENTED" -gt 0 ]; then
    echo -e "${YELLOW}⚠️  Found $COMMENTED lines of commented code${NC}"
    grep -r "^\s*//.*=" src/app --include="*.ts" | grep -v ".spec.ts" | head -3
else
    echo -e "${GREEN}✅ No commented code found${NC}"
fi
echo ""

# ──────────────────────────────────────────────────────
# 9. TEST COVERAGE
# ──────────────────────────────────────────────────────
echo -e "${BLUE}[9/10] Checking test coverage...${NC}"
if [ -f coverage/index.html ]; then
    COVERAGE=$(grep -o '"lineCoverage":[0-9.]*' coverage/index.html | head -1 | grep -o '[0-9.]*')
    if (( $(echo "$COVERAGE < 80" | bc -l) )); then
        echo -e "${YELLOW}⚠️  Test coverage below 80%: ${COVERAGE}%${NC}"
    else
        echo -e "${GREEN}✅ Good test coverage: ${COVERAGE}%${NC}"
    fi
else
    echo -e "${YELLOW}⚠️  No coverage report found. Run: ng test --code-coverage${NC}"
fi
echo ""

# ──────────────────────────────────────────────────────
# 10. TYPESCRIPT COMPILATION
# ──────────────────────────────────────────────────────
echo -e "${BLUE}[10/10] Checking TypeScript compilation...${NC}"
if npx tsc --noEmit --strict 2>&1 | grep -q "error TS"; then
    echo -e "${RED}❌ TypeScript errors found${NC}"
    npx tsc --noEmit --strict 2>&1 | grep "error TS" | head -5
    ISSUES_FOUND=$((ISSUES_FOUND + 1))
else
    echo -e "${GREEN}✅ TypeScript compilation successful${NC}"
fi
echo ""

# ──────────────────────────────────────────────────────
# SUMMARY
# ──────────────────────────────────────────────────────
echo "================================="
if [ "$ISSUES_FOUND" -eq 0 ]; then
    echo -e "${GREEN}✅ All checks passed!${NC}"
else
    echo -e "${RED}⚠️  Found $ISSUES_FOUND critical issue(s)${NC}"
fi
echo "================================="
echo ""

# Exit with error if critical issues found
if [ "$ISSUES_FOUND" -gt 0 ]; then
    exit 1
else
    exit 0
fi
