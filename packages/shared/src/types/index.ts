import type {
  UserRole,
  BookingStatus,
  UrgencyLevel,
  PaymentMethod,
  PaymentStatus,
  MessageStatus,
  VerificationStatus,
  HandymanStatus,
  NotificationType,
} from '../constants';

export interface Timestamp {
  seconds: number;
  nanoseconds: number;
}

export interface GeoPoint {
  latitude: number;
  longitude: number;
}

export interface BaseDocument {
  id: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface User extends BaseDocument {
  uid: string;
  email: string;
  displayName: string;
  phoneNumber: string;
  role: UserRole;
  photoURL: string | null;
  isActive: boolean;
  fcmToken: string | null;
}

export interface ClientProfile extends BaseDocument {
  userId: string;
  address: string | null;
  city: string;
  barangay: string;
  coordinates: GeoPoint | null;
}

export interface HandymanProfile extends BaseDocument {
  userId: string;
  address: string | null;
  city: string;
  barangay: string;
  coordinates: GeoPoint | null;
  verificationStatus: VerificationStatus;
  verificationDocuments: string[];
  skills: string[];
  skillIds: string[];
  experience: string | null;
  bio: string | null;
  status: HandymanStatus;
  avgRating: number;
  totalJobs: number;
  totalEarnings: number;
}

export interface AdminProfile extends BaseDocument {
  userId: string;
  permissions: string[];
}

export interface Category extends BaseDocument {
  name: string;
  description: string;
  imageUrl: string | null;
  isActive: boolean;
  sortOrder: number;
}

export interface Skill extends BaseDocument {
  categoryId: string;
  name: string;
  description: string;
  basePrice: number;
  durationMinutes: number;
  isActive: boolean;
}

export interface Schedule extends BaseDocument {
  handymanId: string;
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  isAvailable: boolean;
}

export interface UnavailableBlock extends BaseDocument {
  handymanId: string;
  startDateTime: Timestamp;
  endDateTime: Timestamp;
  reason: string | null;
}

export interface ServiceRequest extends BaseDocument {
  clientId: string;
  handymanId: string | null;
  categoryId: string;
  skillId: string;
  description: string;
  address: string;
  coordinates: GeoPoint | null;
  scheduledDate: Timestamp | null;
  urgency: UrgencyLevel;
  status: BookingStatus;
  price: number;
  paymentMethod: PaymentMethod | null;
  paymentStatus: PaymentStatus;
  cancelledBy: string | null;
  cancelReason: string | null;
  completedAt: Timestamp | null;
}

export interface Transaction extends BaseDocument {
  serviceRequestId: string;
  clientId: string;
  handymanId: string;
  amount: number;
  adminFee: number;
  handymanEarnings: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymongoPaymentId: string | null;
  referenceNumber: string;
  remittanceStatus: PaymentStatus;
  remittedAt: Timestamp | null;
}

export interface Feedback extends BaseDocument {
  serviceRequestId: string;
  clientId: string;
  handymanId: string;
  rating: number; // 1-5
  comment: string | null;
}

export interface Message extends BaseDocument {
  serviceRequestId: string;
  senderId: string;
  receiverId: string;
  content: string;
  status: MessageStatus;
  readAt: Timestamp | null;
}

export interface Notification extends BaseDocument {
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  data: Record<string, string> | null;
  isRead: boolean;
  relatedId: string | null;
}
