// Mock documents data for testing

export const MOCK_DOCUMENTS = [
  {
    id: '1',
    title: 'Passport',
    status: 'verified',
    uploadedAt: '2024-06-15T10:30:00Z',
    expiryDate: '2028-06-15T00:00:00Z',
    fileUrl: 'https://via.placeholder.com/300x400?text=Passport',
  },
  {
    id: '2',
    title: 'National ID',
    status: 'verified',
    uploadedAt: '2024-05-20T14:45:00Z',
    expiryDate: '2025-12-31T00:00:00Z',
    fileUrl: 'https://via.placeholder.com/300x400?text=National+ID',
  },
  {
    id: '3',
    title: 'Birth Certificate',
    status: 'pending',
    uploadedAt: '2024-07-01T09:15:00Z',
    expiryDate: null,
    fileUrl: 'https://via.placeholder.com/300x400?text=Birth+Certificate',
  },
];

export const MOCK_DOCUMENTS_RESPONSE = {
  data: MOCK_DOCUMENTS,
  totalCount: 3,
  pageNumber: 1,
  pageSize: 10,
};
