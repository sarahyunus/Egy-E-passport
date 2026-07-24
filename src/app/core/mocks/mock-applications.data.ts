// src/app/core/mocks/mock-applications.data.ts

export const MOCK_APPLICATION = {
  id: 'app-001',
  status: 'draft',
  personalInfo: {
    nationalId: '30001011234567',
    governorate: 'القاهرة',
    address: 'شارع النيل، القاهرة',
    nationality: 'مصري',
    placeOfBirth: 'القاهرة',
    profilePhotoUrl: 'https://i.pravatar.cc/150?img=12',
  },
  documents: [
    {
      id: 'doc-001',
      type: 'nationalId',
      uploadedAt: '2024-01-15T00:00:00Z',
      status: 'verified',
    },
  ],
  createdAt: '2024-01-15T00:00:00Z',
};

export const MOCK_APPLICATION_STATUS = {
  applicationId: 'app-001',
  status: 'under-review',
  stage: 'document-verification',
  progress: 50,
  estimatedCompletion: '2024-02-15T00:00:00Z',
  notes: 'جاري مراجعة المستندات المرفوعة',
};

export const MOCK_APPLICATIONS_LIST = [
  {
    id: 'app-001',
    status: 'submitted',
    createdAt: '2024-01-15T00:00:00Z',
    referenceNumber: 'REF-001',
  },
  {
    id: 'app-002',
    status: 'draft',
    createdAt: '2024-01-10T00:00:00Z',
    referenceNumber: null,
  },
];

export const MOCK_APPLICATIONS_RESPONSE = {
  data: MOCK_APPLICATIONS_LIST,
  totalCount: 2,
};
