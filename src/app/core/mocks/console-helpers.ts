// This script helps you bypass authentication and test features directly
// Run this in browser DevTools Console after app loads

// 1. SET MOCK TOKEN IN LOCALSTORAGE
localStorage.setItem('token', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjMiLCJuYW1lIjoiQWhtZWQiLCJpYXQiOjE1MTYyMzkwMjJ9.TJVA95OrM7E2cBab30RMHrHDcEfxjoYZgeFONFh7HgQ');

// 2. NAVIGATE TO ANY PROTECTED ROUTE
window.location.href = '/documents';

// 3. VERIFY YOU'RE LOGGED IN (check if token is in localStorage)
console.log('Token:', localStorage.getItem('token'));

// 4. BYPASS LOGIN (alternative method - set token and reload)
// localStorage.setItem('token', 'mock-token');
// location.reload();

// ADDITIONAL HELPERS:

// Clear all auth data
function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('refreshToken');
  window.location.href = '/login';
}

// Check current auth status
function checkAuth() {
  const token = localStorage.getItem('token');
  console.log('Authenticated:', !!token);
  return !!token;
}

// Get mock token
function getMockToken() {
  return localStorage.getItem('token');
}
