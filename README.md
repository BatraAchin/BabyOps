# BabyOps

Help two parents stay aligned on Tasks, Unknowns, and Decisions for pregnancy + early baby months.

## Tech Stack

- **Framework**: Next.js 14+ (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (to be added)
- **Backend**: Firebase Firestore (mock data for now)
- **Hosting**: Vercel (when ready)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles with Tailwind
├── lib/                    # Shared library code
│   ├── types/             # TypeScript types
│   ├── data/              # Data layer (mock + Firebase)
│   ├── providers/         # React Context providers
│   └── USAGE_EXAMPLE.tsx  # Example components
├── SPEC.md                # Product requirements
├── TECH_STACK.md          # Technology decisions
├── Milestone1.MD          # UI/UX flows and screens
└── MOCK_DATA_STRATEGY.md  # Data layer strategy
```

## Development

### Path Aliases

The project uses `@/` as an alias for the root directory. Configured in `tsconfig.json`:

```typescript
import { useData } from '@/lib/providers/DataProvider';
import { Task } from '@/lib/types';
```

### Data Layer

Currently using mock data service. See `lib/data/mock/` for implementation.

To switch to Firebase later:
1. Create `lib/data/firebase/service.ts`
2. Update `lib/providers/DataProvider.tsx` to use Firebase service
3. No component changes needed!

## Next Steps

1. ✅ Set up Next.js project
2. ✅ Configure TypeScript and Tailwind
3. ✅ Create data layer with mock service
4. ⏭️ Add shadcn/ui components
5. ⏭️ Build screens (see Milestone1.MD)
6. ⏭️ Add Firebase integration

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

