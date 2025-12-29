# Tech Stack

## Overview
This document outlines the technology choices for BabyOps, a web application designed to help two parents stay aligned on Tasks, Unknowns, and Decisions during pregnancy and early baby months.

## Frontend

### Next.js (App Router) + TypeScript
- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Rationale**:
  - Server-side rendering and static generation for fast initial loads
  - Built-in routing and API routes
  - Excellent developer experience
  - Strong TypeScript support for type safety
  - App Router provides modern React patterns (Server Components, Streaming)

### Styling & UI Components
- **CSS Framework**: Tailwind CSS
- **Component Library**: shadcn/ui
- **Rationale**:
  - Tailwind enables rapid, responsive UI development
  - shadcn/ui provides clean, accessible components that ship fast
  - Mobile-first design approach aligns with the "web only" constraint
  - Components are copy-pasteable and customizable (not a traditional npm package)
  - Excellent mobile UI support out of the box

## Backend

### Firebase Authentication
- **Service**: Firebase Auth
- **Rationale**:
  - No server to manage
  - Simple anonymous or email-based auth if needed (though the app uses URL-based sharing)
  - Can be used for optional user identification without requiring login

### Firebase Firestore
- **Database**: Cloud Firestore
- **Rationale**:
  - No server to manage
  - Real-time synchronization between devices
  - Simple sharing via URL (space ID maps to Firestore document/collection)
  - Automatic offline support
  - Scales automatically
  - Perfect for the "fastest/lowest friction sharing" requirement

## Hosting & Infrastructure

### Vercel
- **Platform**: Vercel for Next.js frontend
- **Rationale**:
  - Zero-config deployment
  - Excellent performance (edge network, automatic optimizations)
  - Seamless integration with Next.js
  - Automatic HTTPS
  - Preview deployments for every PR

### Firebase (Auth & Firestore)
- **Platform**: Firebase (hosted by Google)
- **Rationale**:
  - Firebase services are fully managed
  - No additional infrastructure needed
  - Auth and Firestore are hosted by Firebase itself
  - Simple configuration and setup

## Architecture Notes

### Data Sharing Model
- Each "space" is identified by a unique ID in the URL (`?space=<id>`)
- Space ID maps to a Firestore collection/document
- No authentication required for access (anyone with link can read/write)
- Local persona selection (Me/Wife) stored in browser localStorage

### Real-time Sync
- Firestore's real-time listeners enable instant updates across devices
- When one parent updates a task/unknown/decision, the other sees it immediately
- No polling or manual refresh needed

### Progressive Web App (PWA)
- Next.js supports PWA features out of the box
- Can be installed on mobile devices for app-like experience
- Works offline with Firestore's offline persistence

## Development Tools (Recommended)

- **Package Manager**: npm or pnpm
- **Linting**: ESLint + TypeScript ESLint
- **Formatting**: Prettier
- **Version Control**: Git

## Environment Variables

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

## Future Considerations

- If authentication becomes necessary, Firebase Auth can be easily integrated
- Firestore security rules can be added for access control if needed
- Analytics can be added via Firebase Analytics or Vercel Analytics

