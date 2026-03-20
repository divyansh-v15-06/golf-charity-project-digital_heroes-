# Development Plan: Golf Charity Subscription Platform

This document outlines the phased implementation strategy for the **Golf Charity Subscription Platform**.

## 📅 Phase 1: Foundation & Authentication
**Goal**: Establish the base project and secure user access.
1.  **Initialize Project**: Next.js with Tailwind CSS.
2.  **Supabase Setup**: Connect using existing environment keys.
3.  **Authentication**: Implement login/signup using Supabase Auth.
4.  **Base Layout**: Create a "High Performance" modern landing page shell.

## 📅 Phase 2: Core Gameplay (Scores)
**Goal**: Implement the primary user action—score tracking.
1.  **Score Schema**: Setup `scores` table in Supabase.
2.  **Entry Flow**: Build the Stableford input form (1-45 range).
3.  **Rolling Logic**: Implement backend logic for keeping only the last 5 scores.
4.  **User Dashboard**: Display current subscription state and recent scores.

## 📅 Phase 3: Charity System
**Goal**: Integrate the charitable impact layer.
1.  **Charity Database**: Setup `charities` table.
2.  **Directory**: Build search/filter interface for users.
3.  **Selection**: Allow users to link their profile to a charity (Min 10% contribution).

## 📅 Phase 4: Draw Logic & Verification
**Goal**: Build the reward engine and the winner proof flow.
1.  **Draw Functions**: Create randomized and algorithmic prize pool calculation.
2.  **Admin Panel**: Trigger manual draws and publish results.
3.  **Verification**: Implement proof upload (screenshot) and admin approval system.

## 📅 Phase 5: Admin & Analytics
**Goal**: Enable management and transparency.
1.  **Admin CRUD**: Full management of users and scores.
2.  **Analytics**: Dashboards for prize pools, enrollment stats, and charity totals.

## 📅 Phase 6: Razorpay Integration (Final Step)
**Goal**: Finalize the payment and subscription layer.
1.  **Razorpay Dashboard**: Setup plans (Monthly/Yearly).
2.  **Frontend Checkout**: Integrate Razorpay SDK for secure payments.
3.  **Webhook Handling**: Listen for payment events to update subscription statuses.

---

### 🔑 Security & Performance
- **HTTPS**: Enforced for all routes.
- **JWT**: Secure session management via Supabase.
- **Mobile-First**: Fully responsive design throughout all phases.
