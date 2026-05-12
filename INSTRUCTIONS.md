# Loan Underwriting Web Application

A modern fintech web platform that guides customers through the loan application and underwriting process until approval.

---

# Table of Contents

1. System Architecture
2. Application Flow
3. Frontend Component Hierarchy
4. Backend Folder Structure
5. API Modules
6. Recommended Technologies
7. Security Considerations
8. Future Improvements

---

# 1. System Architecture

## High-Level Architecture Diagram

```text
 ┌──────────────────────────┐
 │        CLIENT APP        │
 │  React + TypeScript UI   │
 │--------------------------│
 │ Login / Signup           │
 │ Loan Application Form    │
 │ Dashboard                │
 │ Payment Charts           │
 └────────────┬─────────────┘
              │ HTTPS API
              ▼
 ┌──────────────────────────┐
 │       API GATEWAY        │
 │ Node.js / Express API    │
 │--------------------------│
 │ Auth Middleware          │
 │ Rate Limiting            │
 │ Validation               │
 │ Logging                  │
 └────────────┬─────────────┘
              │
 ┌────────────┼─────────────┐
 ▼            ▼             ▼
┌──────────┐ ┌───────────┐ ┌─────────────┐
│ AUTH     │ │ LOAN      │ │ DOCUMENT    │
│ SERVICE  │ │ SERVICE   │ │ SERVICE     │
│----------│ │-----------│ │-------------│
│ JWT      │ │ Underwrite│ │ File Upload │
│ OAuth    │ │ Risk Eval │ │ OCR         │
└────┬─────┘ └────┬──────┘ └────┬────────┘
     │            │              │
     └──────┬─────┴──────┬───────┘
            ▼            ▼
     ┌─────────────────────────┐
     │      PostgreSQL DB      │
     │-------------------------│
     │ Users                   │
     │ Loans                   │
     │ Payments                │
     │ Documents               │
     │ UnderwritingResults     │
     └─────────────────────────┘
```

---

# 2. Application Flow

---

## Step 1 — User Authentication

### User Actions
- Register using email/password
- Login with Google OAuth
- Phone authentication

### Frontend Components
```text
AuthForm.tsx
LoginPage.tsx
SignupPage.tsx
```

### Backend Endpoints
```http
POST /api/auth/register
POST /api/auth/login
POST /api/auth/google
```

---

## Step 2 — Loan Application Submission

### Customer Uploads
- ID or Passport
- Latest Payslip
- Loan Amount

### Frontend Component
```text
LoanApplicationForm.tsx
```

### Backend Endpoint
```http
POST /api/loans/apply
```

### Services Triggered
- File upload service
- OCR verification
- Input validation
- Underwriting engine

---

## Step 3 — Underwriting Evaluation

### Underwriting Checks
- Debt-to-income ratio
- Payslip verification
- Loan amount threshold
- Risk scoring

### Backend Service
```text
underwriting.service.ts
```

### Possible Results
```text
Approved
Conditionally Approved
Pending Review
Rejected
```

---

## Step 4 — Loan Dashboard

### Dashboard Displays
- Loan status
- Repayment history
- Doughnut chart
- Remaining balance

### Frontend Components
```text
PaymentTable.tsx
LoanProgressChart.tsx
LoanStatusCard.tsx
```

### Backend Endpoints
```http
GET /api/loans/:id
GET /api/payments/:loanId
```

---

# 3. Frontend Component Hierarchy

## Frontend Folder Structure

```text
src/
│
├── app/
├── pages/
├── components/
├── services/
├── hooks/
├── store/
├── utils/
└── types/
```

---

## React Component Tree

```text
App
│
├── AuthLayout
│   ├── LoginPage
│   │   ├── LoginForm
│   │   ├── GoogleLoginButton
│   │   └── ForgotPassword
│   │
│   └── SignupPage
│       └── SignupForm
│
├── DashboardLayout
│   ├── Sidebar
│   ├── Navbar
│   │
│   └── LoanDashboardPage
│       ├── LoanStatusCard
│       ├── LoanApplicationForm
│       │   ├── IDUpload
│       │   ├── PayslipUpload
│       │   ├── LoanAmountInput
│       │   ├── TermsCheckbox
│       │   └── SubmitButton
│       │
│       ├── PaymentTable
│       │   ├── TableHeader
│       │   ├── TableRow
│       │   └── Pagination
│       │
│       └── LoanProgressChart
│
└── AdminLayout
    ├── LoanReviewPage
    ├── UserManagement
    └── ReportsPage
```

---

## Recommended State Management

### Recommended Libraries
- Redux Toolkit OR Zustand
- React Query / TanStack Query

### Example Store Structure

```text
store/
├── authStore.ts
├── loanStore.ts
└── paymentStore.ts
```

---

# 4. Backend Folder Structure

## Recommended Stack
- Node.js
- Express.js OR NestJS
- TypeScript
- PostgreSQL

---

## Backend Structure

```text
backend/
│
├── src/
│   ├── config/
│   │   ├── database.ts
│   │   ├── jwt.ts
│   │   └── env.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.routes.ts
│   │   │   ├── auth.middleware.ts
│   │   │   └── auth.validation.ts
│   │   │
│   │   ├── users/
│   │   ├── loans/
│   │   ├── documents/
│   │   ├── payments/
│   │   └── underwriting/
│   │
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   ├── logger.middleware.ts
│   │   └── rateLimiter.middleware.ts
│   │
│   ├── services/
│   │   ├── ocr.service.ts
│   │   ├── email.service.ts
│   │   └── storage.service.ts
│   │
│   ├── utils/
│   │   ├── loanCalculator.ts
│   │   ├── riskEngine.ts
│   │   └── validators.ts
│   │
│   ├── uploads/
│   │
│   ├── app.ts
│   └── server.ts
│
├── prisma/
│   └── schema.prisma
│
├── package.json
└── tsconfig.json
```

---

# 5. API Modules

---

## Authentication Module

### Responsibilities
- User registration
- Login
- JWT authentication
- Google OAuth

### Endpoints

```http
POST /auth/register
POST /auth/login
POST /auth/google
```

---

## Loans Module

### Responsibilities
- Loan applications
- Loan approval workflow
- Loan schedules

### Endpoints

```http
POST /loans/apply
GET /loans/:id
PATCH /loans/:id/status
```

---

## Documents Module

### Responsibilities
- Upload documents
- OCR extraction
- Verification

### Endpoints

```http
POST /documents/upload
```

---

## Payments Module

### Responsibilities
- Payment tracking
- Repayment schedules

### Endpoints

```http
GET /payments/:loanId
POST /payments
```

---

## Underwriting Module

### Responsibilities
- Risk scoring
- Credit evaluation
- Loan recommendation

### Endpoints

```http
POST /underwriting/evaluate
```

---

# 6. Recommended Technologies

## Frontend
- React
- TypeScript
- TailwindCSS
- ShadCN UI
- React Hook Form
- Recharts OR Chart.js

---

## Backend
- Node.js
- Express.js OR NestJS
- Prisma ORM
- JWT Authentication

---

## Database
- PostgreSQL

---

## Cloud & Storage
- AWS S3 OR Cloudinary
- Vercel (Frontend)
- Railway / Render / AWS EC2 (Backend)

---

# 7. Security Considerations

## Authentication Security
- Password hashing using bcrypt
- JWT token expiration
- Refresh token support

---

## API Security
- Rate limiting
- Input validation
- Helmet middleware
- CORS protection

---

## File Upload Security
- File type validation
- File size limits
- Virus scanning (recommended)

---

## Access Control
- Role-based access control
- Protected routes
- Admin-only endpoints

---

# 8. Future Improvements

## AI & Automation
- AI-based fraud detection
- Smart OCR extraction
- Automated credit scoring

---

## Financial Features
- Loan refinancing
- Multiple loan products
- Auto payment integration

---

## Notifications
- SMS reminders
- Email alerts
- Push notifications

---

# End of README