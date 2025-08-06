# ProjectAuth - Authentication System ‌By Mohammad Reza Tabari

A modern authentication system built with Next.js, TypeScript, and SCSS modules.

## Features

- 🔐 Authentication flow with phone number validation
- 📱 Iranian mobile number validation (11 digits starting with 09)
- 🎨 Responsive design with SCSS modules
- 🔄 Context API for state management
- 📊 User dashboard with profile information
- ⚡ Fast API integration with randomuser.me
- 🛡️ TypeScript safety throughout

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: SCSS Modules with nesting
- **Validation**: Zod schema validation
- **State Management**: React Context API
- **API**: Random User API for demo data

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── auth/           # Authentication page
│   ├── dashboard/      # Dashboard page
│   └── layout.tsx      # Root layout with providers
├── components/         # Reusable UI components
│   ├── Button/         # Button component
│   └── Input/          # Input component with validation
├── context/            # React Context providers
│   └── AuthContext.tsx # Authentication context
├── styles/             # Global styles
├── types/              # TypeScript type definitions
└── utils/              # Utility functions and validation
```

## Authentication Flow

1. User enters Iranian mobile number (format: 09XXXXXXXXX)
2. Form validates the phone number using Zod schema
3. On login, app fetches random user data from randomuser.me API
4. User data is stored in localStorage and Context
5. User is redirected to dashboard
6. Dashboard displays user information and provides logout functionality

## Validation Rules

- Phone number must be exactly 11 digits
- Must start with "09" (Iranian mobile format)
- Required field validation
- Real-time validation feedback

## Responsive Design

- Mobile-first approach
- Breakpoints: 480px, 768px, 1200px
- Flexible grid layouts
- Touch-friendly interfaces

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Demo

This is a demonstration project that uses fake user data from the Random User API. The phone number validation is for Iranian mobile numbers but doesn't affect the actual login process.