# ProjectAuth - Authentication System ‌By Mohammad Reza Tabari

A modern authentication system built with Next.js, TypeScript, and SCSS modules.

<br />
<p align="center">
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="Reactjs" />
    <img src="https://img.shields.io/badge/Next%20JS-20232A?style=for-the-badge&logo=nextdotjs&logoColor=fefefe" alt="HTML5" /> 
    <img src="https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E" alt="Javascript" />
    <img src="https://img.shields.io/badge/imrt.dev-20232A?style=for-the-badge&logo=dailydotdev&logoColor=00faf5" alt="Programmer MRT" />
</p>

 <h3 align="center"><a href="https://professional-portfolio-mrt.vercel.app/en/"><strong>« Try the demo here »</strong></a></h3>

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
 
 ## Contact

If you want to contact me, you can reach me through below handles.

[![linkedin](https://img.shields.io/badge/MohammadReza_tabari_LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/mrtseven/)
[![Github](https://img.shields.io/badge/Mohammad_Reza_Tabari_Github-20232A?style=for-the-badge&logo=Github&logoColor=white)](https://github.com/mrtseven/)
