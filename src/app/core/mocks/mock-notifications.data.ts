// Mock notifications data for testing

export const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    title: 'Document Verified',
    description: 'Your passport has been verified successfully',
    timestamp: new Date(Date.now() - 3600000), // 1 hour ago
    isRead: false,
    type: 'approved',
    category: 'documents',
    actionLabel: 'View',
    actionRoute: '/documents/1',
  },
  {
    id: '2',
    title: 'Document Update Required',
    description: 'Your national ID requires an update',
    timestamp: new Date(Date.now() - 7200000), // 2 hours ago
    isRead: false,
    type: 'update',
    category: 'documents',
  },
  {
    id: '3',
    title: 'Visa Application Approved',
    description: 'Your UK visa application has been approved',
    timestamp: new Date(Date.now() - 86400000), // 1 day ago
    isRead: true,
    type: 'approved',
    category: 'requests',
  },
];

export const MOCK_NOTIFICATIONS_RESPONSE = {
  data: MOCK_NOTIFICATIONS,
  totalCount: 3,
  pageNumber: 1,
  pageSize: 10,
  totalUnreadCount: 2,
};
