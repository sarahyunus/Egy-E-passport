// src/app/core/mocks/mock-wallet.data.ts

export const MOCK_WALLET = {
  id: 'wallet-001',
  balance: 10000,
  status: 'active',
  createdAt: '2024-01-01T00:00:00Z',
};

export const MOCK_PASSPORT = {
  id: 'passport-001',
  number: 'A12345678',
  issuedDate: '2024-01-01T00:00:00Z',
  expiryDate: '2034-01-01T00:00:00Z',
  status: 'valid' as const,
  profilePhoto: 'https://i.pravatar.cc/150?img=12',
};

export const MOCK_QR_CODE = {
  qrCode: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  expiryDate: '2024-12-31T00:00:00Z',
  refreshedAt: '2024-01-15T00:00:00Z',
};

export const MOCK_WALLET_RESPONSE = {
  wallet: MOCK_WALLET,
  passport: MOCK_PASSPORT,
  qrCode: MOCK_QR_CODE,
};
