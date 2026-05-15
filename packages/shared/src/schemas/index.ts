import { z } from 'zod';

export const emailSchema = z.string().email('Invalid email address');

export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number');

export const displayNameSchema = z
  .string()
  .min(2, 'Name must be at least 2 characters')
  .max(50, 'Name must be at most 50 characters');

export const phoneNumberSchema = z
  .string()
  .regex(/^09\d{9}$/, 'Invalid Philippine mobile number (e.g., 09123456789)');

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  displayName: displayNameSchema,
  email: emailSchema,
  phoneNumber: phoneNumberSchema,
  password: passwordSchema,
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const otpVerificationSchema = z.object({
  otp: z.string().length(6, 'OTP must be 6 digits'),
});

export type OtpVerificationInput = z.infer<typeof otpVerificationSchema>;

export const handymanVerificationSchema = z.object({
  bio: z.string().min(10, 'Bio must be at least 10 characters').max(500).optional(),
  experience: z.string().min(10, 'Experience must be at least 10 characters').max(500).optional(),
});

export type HandymanVerificationInput = z.infer<typeof handymanVerificationSchema>;

export const serviceRequestSchema = z.object({
  categoryId: z.string().min(1, 'Category is required'),
  skillId: z.string().min(1, 'Skill is required'),
  description: z.string().min(10, 'Description must be at least 10 characters').max(500),
  address: z.string().min(5, 'Address must be at least 5 characters').max(200),
  scheduledDate: z.date().optional(),
  urgency: z.enum(['regular', 'urgent']),
  paymentMethod: z.enum(['cash', 'gcash']),
});

export type ServiceRequestInput = z.infer<typeof serviceRequestSchema>;

export const feedbackSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().max(500).optional(),
});

export type FeedbackInput = z.infer<typeof feedbackSchema>;

export const messageSchema = z.object({
  content: z.string().min(1, 'Message cannot be empty').max(2000),
});

export type MessageInput = z.infer<typeof messageSchema>;

export const profileUpdateSchema = z.object({
  displayName: displayNameSchema.optional(),
  phoneNumber: phoneNumberSchema.optional(),
  address: z.string().min(5).max(200).optional(),
  city: z.string().optional(),
  barangay: z.string().optional(),
});

export type ProfileUpdateInput = z.infer<typeof profileUpdateSchema>;

export const scheduleSchema = z.object({
  dayOfWeek: z.number().min(0).max(6),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, 'Use HH:mm format'),
  endTime: z.string().regex(/^\d{2}:\d{2}$/, 'Use HH:mm format'),
  isAvailable: z.boolean(),
});

export type ScheduleInput = z.infer<typeof scheduleSchema>;

export const categorySchema = z.object({
  name: z.string().min(2).max(50),
  description: z.string().min(10).max(500),
  sortOrder: z.number().min(0),
});

export type CategoryInput = z.infer<typeof categorySchema>;

export const skillSchema = z.object({
  categoryId: z.string().min(1, 'Category is required'),
  name: z.string().min(2).max(50),
  description: z.string().min(10).max(500),
  basePrice: z.number().min(0),
  durationMinutes: z.number().min(15).max(480),
});

export type SkillInput = z.infer<typeof skillSchema>;
