# FIXITAG — Development Progress Tracker

A handyman service finder and booking platform for Tagbilaran City.

**Tech Stack:** Expo (React Native) + Vite (React) + Firebase + TypeScript + Tailwind

---

## Phase 1: Project Initialization & Foundation ✅

- [x] Monorepo structure (npm workspaces: `packages/shared`, `mobile`, `admin`)
- [x] Shared package — TypeScript types, Zod schemas, constants, utilities
- [x] Expo mobile app — TypeScript, Expo Router, NativeWind
- [x] Vite admin dashboard — React, Tailwind, Shadcn-compatible CSS vars
- [x] Firebase Firestore rules, Storage rules, composite indexes
- [x] Auth screens (Login, Register, Role Select, OTP Verify)
- [x] Role-based routing groups: `(auth)`, `(client)`, `(handyman)`
- [x] Client tab layout (Home, Bookings, Messages, Profile)
- [x] Handyman tab layout (Available Jobs, My Jobs, Messages, Profile)
- [x] Admin pages (Dashboard, Users, Categories, Skills, Transactions, Reports)
- [x] Zustand stores (auth, admin auth)

---

## Phase 1.5: Infrastructure Stabilization ✅

- [x] Removed Firebase runtime from shared package
- [x] Single Firebase init per app (env-based, no hardcoded credentials)
- [x] Mobile: `src/services/firebase.ts` single init point
- [x] Admin: `src/lib/firebase.ts` single init point
- [x] Removed Firebase Storage integration entirely
- [x] `.env` templates created for mobile and admin
- [x] All type checks pass, admin builds clean

---

## Phase 2: Authentication Flow

- [ ] Firebase Auth integration with real credentials
- [ ] Phone OTP verification (client)
- [ ] Handyman verification document upload flow
- [ ] Account approval workflow (admin reviews handyman profiles)
- [ ] Auth state persistence via AsyncStorage (mobile)
- [ ] Role-based redirect guards hardened
- [ ] Logout with full state cleanup

---

## Phase 3: Client App Foundation

- [ ] Service browsing by category
- [ ] Skill listing per category with pricing
- [ ] Service request creation (regular + urgent)
- [ ] Booking lifecycle UI (Pending → Ongoing → Completed → Cancelled)
- [ ] Profile management (edit display name, phone, address)

---

## Phase 4: Handyman App Foundation

- [ ] Skill selection from available categories
- [ ] Weekly availability schedule
- [ ] Unavailable time blocks
- [ ] Job feed (nearby requests matching skills)
- [ ] Accept / reject job requests
- [ ] Booking status updates
- [ ] Profile with verification status display

---

## Phase 5: Booking & Matching System

- [ ] Skill-based matching algorithm
- [ ] Location proximity matching
- [ ] Availability filtering
- [ ] Urgent request broadcast to nearest handymen
- [ ] First-to-accept assignment for urgent requests
- [ ] Firestore transactions for atomic booking state changes

---

## Phase 6: Messaging System

- [ ] Real-time chat (Firestore snapshot listeners)
- [ ] Request-based conversation threads
- [ ] Message status tracking (sent → delivered → read)
- [ ] Chat UI for both client and handyman

---

## Phase 7: Notifications

- [ ] FCM token registration
- [ ] Push notifications for booking status changes
- [ ] Urgent request alerts
- [ ] In-app notification list
- [ ] Badge counters for unread notifications

---

## Phase 8: Payments

- [ ] Cash payment logging
- [ ] GCash via PayMongo integration
- [ ] Invoice generation (client-facing receipt)
- [ ] Payment status tracking
- [ ] Remittance tracking (admin → handyman)

---

## Phase 9: Admin Dashboard Full Feature Set

- [ ] User management with search and role filter
- [ ] Handyman verification approval / rejection
- [ ] Category CRUD with image URL
- [ ] Skill CRUD with base pricing
- [ ] Transaction oversight table
- [ ] Report charts (most booked services, ratings, admin fees, sales)

---

## Phase 10: Testing & Deployment

- [ ] Unit tests for shared business logic
- [ ] Firestore security rules testing
- [ ] Admin dashboard deploy (Vercel)
- [ ] Mobile app build (Expo EAS)
- [ ] Firebase deploy (rules, indexes)
- [ ] End-to-end booking flow test

---

## Notes

- Firebase credentials must be inserted into `mobile/.env` and `admin/.env` before testing auth flows.
- Firebase Storage is disabled due to billing constraints. All images use direct string URLs (`imageUrl`).
- The monorepo uses npm workspaces. Shared code lives in `packages/shared` and is referenced as `@fixitag/shared`.

---

*Last updated: 2026-05-16*
