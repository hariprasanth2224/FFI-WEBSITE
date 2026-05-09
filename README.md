# Future Founders Institute (FFI) - Website

## Production-Level Web Platform for School Entrepreneurs

A comprehensive Next.js 14 application built with React, TypeScript, and Tailwind CSS for the Future Founders Institute - India's premier startup lab for school students (Grades 10-12).

---

## 📋 Project Overview

**Organization**: Cookdin Pvt Ltd  
**Brand**: Future Founders Institute (FFI)  
**Tagline**: Building Future Entrepreneurs  
**Target Audience**: School students Grades 10-12, School Principals, Parents  
**Status**: Production-Ready v1.0

---

## 🎯 Key Features

- ✅ Multi-page responsive website (8+ unique pages)
- ✅ Student registration & payment integration (Razorpay)
- ✅ School partnership inquiry system
- ✅ QR-based certificate verification portal
- ✅ Dynamic certificate generation
- ✅ Email & WhatsApp notifications
- ✅ SEO optimized with Schema markup
- ✅ PageSpeed 90+ on mobile & desktop
- ✅ WCAG 2.1 AA accessible
- ✅ Admin dashboard ready

---

## 📁 Project Structure

```
FFI-WEBSITE/
├── app/                          # Next.js app directory (App Router)
│   ├── (pages)/                  # Route group for main pages
│   │   ├── about/                # About FFI page
│   │   ├── programs/             # Programs & curriculum page
│   │   ├── pricing/              # Pricing & plans page
│   │   ├── for-schools/          # B2B school partnership page
│   │   ├── certificate/          # Certificate verification portal
│   │   ├── mentors/              # Mentor showcase page
│   │   ├── contact/              # Contact & inquiry page
│   │   ├── register/             # Student/School registration
│   │   ├── blog/                 # Blog articles
│   │   └── privacy/              # Privacy policy page
│   ├── api/                      # API routes (App Router)
│   │   ├── auth/                 # Authentication endpoints
│   │   ├── certificates/         # Certificate operations
│   │   ├── registrations/        # Student/School registrations
│   │   ├── payments/             # Payment processing
│   │   └── forms/                # Form submissions
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
│
├── components/                   # Reusable React components
│   ├── ui/                       # Basic UI components
│   │   ├── Button.tsx            # Button component
│   │   ├── Input.tsx             # Input field component
│   │   └── ...                   # Other UI elements
│   ├── forms/                    # Form components
│   │   ├── StudentRegistration.tsx
│   │   ├── SchoolInquiry.tsx
│   │   └── Contact.tsx
│   ├── sections/                 # Page section components
│   │   └── ...                   # Hero, Features, CTA sections
│   ├── Header.tsx                # Navigation header
│   └── Footer.tsx                # Footer
│
├── models/                       # MongoDB Mongoose schemas
│   ├── StudentRegistration.ts
│   ├── SchoolPartnership.ts
│   ├── Certificate.ts
│   ├── Payment.ts
│   ├── ContactInquiry.ts
│   └── ...
│
├── utils/                        # Utility functions
│   ├── helpers.ts                # General helpers (ID generation, validation)
│   ├── api.ts                    # API utilities (responses, validation)
│   └── ...
│
├── lib/                          # Library configurations
│   ├── mongodb.ts                # MongoDB connection
│   └── ...
│
├── hooks/                        # Custom React hooks
│   └── useForm.ts                # Form handling hook
│
├── types/                        # TypeScript type definitions
│   └── index.ts                  # All interface definitions
│
├── config/                       # Configuration files
│   ├── constants.ts              # App constants, colors, plans
│   └── ...
│
├── styles/                       # Global styles
│   └── globals.css               # Tailwind & custom styles
│
├── public/                       # Static assets
│   ├── images/                   # Images directory
│   ├── favicon.ico
│   └── ...
│
├── Configuration Files:
│   ├── next.config.mjs           # Next.js configuration
│   ├── tsconfig.json             # TypeScript configuration
│   ├── tailwind.config.ts        # Tailwind CSS configuration
│   ├── postcss.config.js         # PostCSS configuration
│   ├── .env.example              # Environment variables template
│   ├── package.json              # Dependencies
│   └── README.md                 # This file
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 14 + React 18 | SSR, SEO, fast performance |
| **Styling** | Tailwind CSS | Rapid responsive UI |
| **Language** | TypeScript | Type safety |
| **Database** | MongoDB Atlas | Flexible schema |
| **Backend** | Node.js + Express.js | API routes |
| **Payment** | Razorpay | India-first payment gateway |
| **Email** | SendGrid/Nodemailer | Automated notifications |
| **Forms** | React Hook Form | Validation & UX |
| **Hosting** | Vercel + Railway | 99.9% uptime |
| **Analytics** | Google Analytics 4 | Conversion tracking |

---

## 🎨 Design System

### Colors
- **Primary Navy**: `#1A2E5A` - Headers, headings
- **Accent Gold**: `#C9A84C` - CTAs, highlights
- **Background Light**: `#F5F7FA` - Section backgrounds
- **Body Text**: `#4A4A4A` - Paragraph text

### Typography
- **Headings**: Montserrat (700-800 weight)
- **Body**: Open Sans (400 weight)
- **All Caps**: For CTAs and labels

### Components
- **Button**: Primary, Secondary, Outline variants
- **Input**: With validation & error states
- **Cards**: Shadow on hover, rounded corners
- **Sections**: Max-width 1200px, responsive padding

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB Atlas account
- Razorpay business account
- Environment variables configured

### Installation

1. **Clone the repository**
```bash
git clone <repo-url>
cd FFI-WEBSITE
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Set up environment variables**
```bash
cp .env.example .env.local
# Edit .env.local with your credentials
```

4. **Run development server**
```bash
npm run dev
# or
yarn dev
```

5. **Open in browser**
```
http://localhost:3000
```

---

## 📝 Environment Variables

Required environment variables (see `.env.example`):

```env
# Database
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/ffi-db

# JWT
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d

# Email Service
SENDGRID_API_KEY=your_key
SMTP_HOST=smtp.gmail.com

# Payment
RAZORPAY_KEY_ID=your_key
RAZORPAY_KEY_SECRET=your_secret

# WhatsApp
WHATSAPP_API_TOKEN=your_token

# App URLs
NEXT_PUBLIC_APP_URL=https://futurefounders.cookdin.in
NEXT_PUBLIC_API_URL=https://api.futurefounders.cookdin.in
```

---

## 📄 Pages & Routes

| Page | Route | Purpose |
|------|-------|---------|
| Home | `/` | Landing page with hero, features, CTA |
| About | `/about` | Mission, team, vision |
| Programs | `/programs` | Curriculum, modules, skills |
| Pricing | `/pricing` | Plan comparison, features |
| For Schools | `/for-schools` | B2B partnership page |
| Certificate | `/certificate` | QR/ID-based verification |
| Mentors | `/mentors` | Founder network showcase |
| Contact | `/contact` | Inquiry form, contact info |
| Register | `/register` | Student/School registration |
| Blog | `/blog` | Articles & resources |
| Privacy | `/privacy` | Privacy policy |

---

## 🔌 API Endpoints

### Students
- `POST /api/registrations/students` - Register student
- `GET /api/registrations/students` - List registrations
- `GET /api/registrations/students/:id` - Get registration

### Schools
- `POST /api/registrations/schools` - Submit partnership inquiry

### Certificates
- `GET /api/certificates/verify?id=CERT_ID` - Verify certificate
- `POST /api/certificates/generate` - Generate certificate

### Payments
- `POST /api/payments/create` - Create order
- `POST /api/payments/verify` - Verify payment
- `POST /api/payments/webhook` - Razorpay webhook

### Forms
- `POST /api/forms/contact` - Contact inquiry
- `POST /api/forms/partnership` - School partnership form

---

## 🔐 Security Features

- ✅ HTTPS enforced
- ✅ CSRF protection on forms
- ✅ Rate limiting on APIs
- ✅ Input sanitization
- ✅ SQL injection prevention (MongoDB)
- ✅ OWASP top 10 compliance
- ✅ Environment variable isolation
- ✅ Secure password hashing (bcryptjs)

---

## ⚡ Performance Optimization

- **Image Optimization**: WebP format, lazy loading
- **Code Splitting**: Route-based code splitting
- **CDN**: Vercel edge network
- **Caching**: Database connection pooling
- **Minification**: Automatic with Next.js build
- **Core Web Vitals**: LCP < 2.5s, 90+ PageSpeed

---

## 📊 Database Models

### StudentRegistration
- Full name, email, phone, grade
- School name, city
- Program ID, plan type
- Payment status, certificate ID

### SchoolPartnership
- School name, principal name
- Contact details, preferred date
- Student count, partnership status

### Certificate
- Student name, certificate ID
- Workshop title, completion date
- QR code, verification status

### Payment
- Order ID, student ID, amount
- Payment status, Razorpay details
- Transaction timestamp

### ContactInquiry
- Name, email, message
- Inquiry type (general/school/student)
- Submission timestamp

---

## 🧪 Testing

```bash
# Type checking
npm run type-check

# Linting
npm run lint

# Build test
npm run build
```

---

## 📈 Deployment

### Vercel (Frontend)
1. Push to Git repository
2. Connect Vercel project
3. Set environment variables
4. Deploy (automatic on push)

### Railway or DO (Backend)
1. Deploy Node.js + Express API
2. Connect MongoDB Atlas
3. Set environment variables
4. Configure domain

---

## 📞 Support & Contact

- **Email**: info@futurefounders.in
- **WhatsApp**: +91 XXXX XXXX XX
- **Address**: Coimbatore, Tamil Nadu, India

---

## 📄 License

Copyright © 2024 Cookdin Pvt Ltd. All rights reserved.

---

## 👥 Team

- **Design**: FFI Design Team
- **Development**: FFI Development Team
- **Product**: FFI Product Team

---

**Last Updated**: April 2024  
**Version**: 1.0.0 - Production Ready
