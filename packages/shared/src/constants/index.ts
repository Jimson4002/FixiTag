export const USER_ROLES = {
  CLIENT: 'client',
  HANDYMAN: 'handyman',
  ADMIN: 'admin',
} as const;

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES];

export const BOOKING_STATUS = {
  PENDING: 'pending',
  ACCEPTED: 'accepted',
  ONGOING: 'ongoing',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

export type BookingStatus = (typeof BOOKING_STATUS)[keyof typeof BOOKING_STATUS];

export const URGENCY_LEVEL = {
  REGULAR: 'regular',
  URGENT: 'urgent',
} as const;

export type UrgencyLevel = (typeof URGENCY_LEVEL)[keyof typeof URGENCY_LEVEL];

export const PAYMENT_METHOD = {
  CASH: 'cash',
  GCASH: 'gcash',
} as const;

export type PaymentMethod = (typeof PAYMENT_METHOD)[keyof typeof PAYMENT_METHOD];

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  REMITTED: 'remitted',
  FAILED: 'failed',
} as const;

export type PaymentStatus = (typeof PAYMENT_STATUS)[keyof typeof PAYMENT_STATUS];

export const MESSAGE_STATUS = {
  SENT: 'sent',
  DELIVERED: 'delivered',
  READ: 'read',
} as const;

export type MessageStatus = (typeof MESSAGE_STATUS)[keyof typeof MESSAGE_STATUS];

export const VERIFICATION_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
} as const;

export type VerificationStatus = (typeof VERIFICATION_STATUS)[keyof typeof VERIFICATION_STATUS];

export const HANDYMAN_STATUS = {
  OFFLINE: 'offline',
  ONLINE: 'online',
  BUSY: 'busy',
} as const;

export type HandymanStatus = (typeof HANDYMAN_STATUS)[keyof typeof HANDYMAN_STATUS];

export const NOTIFICATION_TYPE = {
  BOOKING_CREATED: 'booking_created',
  BOOKING_ACCEPTED: 'booking_accepted',
  BOOKING_ONGOING: 'booking_ongoing',
  BOOKING_COMPLETED: 'booking_completed',
  BOOKING_CANCELLED: 'booking_cancelled',
  URGENT_REQUEST: 'urgent_request',
  MESSAGE_RECEIVED: 'message_received',
  PAYMENT_CONFIRMED: 'payment_confirmed',
  VERIFICATION_APPROVED: 'verification_approved',
  VERIFICATION_REJECTED: 'verification_rejected',
} as const;

export type NotificationType = (typeof NOTIFICATION_TYPE)[keyof typeof NOTIFICATION_TYPE];

export const COLLECTIONS = {
  USERS: 'users',
  CLIENT_PROFILES: 'clientProfiles',
  HANDYMAN_PROFILES: 'handymanProfiles',
  ADMIN_PROFILES: 'adminProfiles',
  CATEGORIES: 'categories',
  SKILLS: 'skills',
  SCHEDULES: 'schedules',
  UNAVAILABLE_BLOCKS: 'unavailableBlocks',
  SERVICE_REQUESTS: 'serviceRequests',
  TRANSACTIONS: 'transactions',
  FEEDBACK: 'feedback',
  MESSAGES: 'messages',
  NOTIFICATIONS: 'notifications',
} as const;
