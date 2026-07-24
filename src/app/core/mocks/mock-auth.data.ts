// Mock authentication data for testing

export const MOCK_USER = {
  id: '123',
  email: 'test@example.com',
  mobileNumber: '201001234567',
  fullName: 'Ahmed Mohamed Ali',
  isEmailVerified: true,
  isMobileVerified: true,
  createdAt: '2024-01-01T00:00:00Z',
  role: 'user',
  isActive: true,
};

export const MOCK_AUTH_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjMiLCJuYW1lIjoiQWhtZWQiLCJpYXQiOjE1MTYyMzkwMjJ9.TJVA95OrM7E2cBab30RMHrHDcEfxjoYZgeFONFh7HgQ';

export const MOCK_LOGIN_RESPONSE = {
  token: MOCK_AUTH_TOKEN,
  refreshToken: 'refresh_token_example',
  expiresIn: 3600,
  user: MOCK_USER,
};

export const MOCK_SIGNUP_RESPONSE = {
  success: true,
  message: 'User registered successfully',
  token: MOCK_AUTH_TOKEN,
  user: MOCK_USER,
};

export const MOCK_FORGOT_PASSWORD_RESPONSE = {
  success: true,
  message: 'Reset code sent to your email/mobile',
};

export const MOCK_RESET_PASSWORD_RESPONSE = {
  success: true,
  message: 'Password reset successfully',
};
