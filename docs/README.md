# Golf Charity Subscription Platform

A modern, emotionally engaging web application that combines **golf performance tracking**, **charity fundraising**, and a **monthly draw-based reward engine**.

> [!NOTE]
> This project is designed to feel modern and purpose-driven, deliberately avoiding the traditional "cliché" aesthetics of the golf industry.

## 🚀 Key Features

### 1. Subscription & Payment Engine
- **Flexible Plans**: Monthly and Yearly (discounted) subscription options.
- **Secure Payments**: Integrated with **Razorpay** (final phase).
- **Automated Lifecycle**: Handles renewals, cancellations, and lapsed states seamlessly.

### 2. Score Management System
- **Stableford Format**: Optimized for 1–45 range entries.
- **Rolling Logic**: Platform retains the **last 5 scores**; new entries automatically replace the oldest.
- **Engaging Flow**: Simple, mobile-first interface for quick score entry.

### 3. Draw & Reward System
- **Monthly Cadence**: Draws executed once every month.
- **Flexible Logic**: Supports both purely **random** (lottery-style) and **weighted algorithmic** draws.
- **Match Types**: 5-Number, 4-Number, and 3-Number matches.
- **Rollover Jackpot**: 5-Number match pools rollover to the next month if no winner is found.

### 4. Charity Integration System
- **The "Impact First" Model**: A minimum of **10%** of every subscription goes to a charity of the user's choice.
- **Direct Donations**: Support for independent donations not tied to gameplay.
- **Charity Directory**: Explore and filter local or national charities.

### 5. Winner Verification System
- **Transparent Process**: Digital verification flow for prize payouts.
- **Proof Uploads**: Users upload score screenshots for admin validation.

## 👥 User Roles
- **Public Visitor**: Explore the concept, browse charities, and sign up.
- **Registered Subscriber**: Access the dashboard, enter scores, select charities, and track winnings.
- **Administrator**: Full control over users, draws, charity listings, and payout verification.

## 🛠️ Technical Stack (Recommended)
- **Frontend**: Next.js / React (Modern, responsive, motion-enhanced).
- **Backend/Database**: **Supabase** (PostgreSQL, Auth, Edge Functions).
- **Authentication**: JWT or session-based (HTTPS enforced).
- **Hosting**: **Vercel** for fast, global deployment.

## 📋 Technical Requirements
- **Mobile-First**: Fully responsive across all devices.
- **Performance**: Optimized assets and minimal blocking resources.
- **Scalability**: Architecture ready for multi-country expansion and corporate accounts.

## 💻 Getting Started

### Prerequisites
- Node.js & npm/yarn
- A Supabase account
- A Stripe Developer account

### Local Setup
1. Clone the repository.
2. Install dependencies: `npm install`
3. Configure Environment Variables (`.env.local`):
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   ```
4. Start development server: `npm run dev`

---

*This project was developed based on the Digital Heroes PRD.*
