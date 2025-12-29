# Mock Data Strategy

## Recommendation: Start with Local Mock Data

**Best approach**: Build with local mock data first, then swap in Firebase later.

### Why Mock Data First?

1. **Faster Development Cycles**
   - No Firebase setup/config needed initially
   - No network dependencies during development
   - Instant data updates (no latency)
   - Can work completely offline

2. **Cost Effective**
   - No Firebase usage costs during development
   - No risk of hitting quotas while testing

3. **Easier Testing**
   - Can easily create edge cases and test scenarios
   - Predictable data for UI development
   - Can simulate different states quickly

4. **Clean Architecture**
   - Forces you to design a data abstraction layer
   - Makes swapping Firebase in later trivial
   - Better separation of concerns

5. **Parallel Development**
   - UI/UX team can work independently
   - Backend/data layer can be developed separately

## Implementation Strategy

### Phase 1: Types & Mock Data (Start Here)

1. **Define TypeScript Types**
   - Create types for Task, Unknown, Decision
   - Define enums for Status, Owner, Category
   - Match exactly what will be in Firestore

2. **Create Mock Data Service**
   - Local in-memory data store
   - Simulates Firestore's real-time behavior
   - Same API interface as Firebase service will have

3. **Use React Context/Provider**
   - Provide data through context
   - Components consume data the same way they will with Firebase
   - Easy to swap providers later

### Phase 2: Build UI (Current Phase)

- Build all screens and components using mock data
- Test all flows and interactions
- Polish UI/UX

### Phase 3: Swap in Firebase (Later)

- Create Firebase service with same interface
- Swap provider in one place
- Test real-time sync
- Deploy

## Data Service Interface

Both mock and Firebase implementations will follow this interface:

```typescript
interface DataService {
  // Tasks
  getTasks(spaceId: string): Promise<Task[]>
  subscribeToTasks(spaceId: string, callback: (tasks: Task[]) => void): () => void
  createTask(spaceId: string, task: Omit<Task, 'id' | 'timestamps'>): Promise<Task>
  updateTask(spaceId: string, taskId: string, updates: Partial<Task>): Promise<void>
  deleteTask(spaceId: string, taskId: string): Promise<void>
  
  // Unknowns
  getUnknowns(spaceId: string): Promise<Unknown[]>
  subscribeToUnknowns(spaceId: string, callback: (unknowns: Unknown[]) => void): () => void
  createUnknown(spaceId: string, unknown: Omit<Unknown, 'id' | 'timestamps'>): Promise<Unknown>
  updateUnknown(spaceId: string, unknownId: string, updates: Partial<Unknown>): Promise<void>
  
  // Decisions
  getDecisions(spaceId: string): Promise<Decision[]>
  subscribeToDecisions(spaceId: string, callback: (decisions: Decision[]) => void): () => void
  createDecision(spaceId: string, decision: Omit<Decision, 'id' | 'timestamps'>): Promise<Decision>
  updateDecision(spaceId: string, decisionId: string, updates: Partial<Decision>): Promise<void>
}
```

## Mock Data Implementation

### Structure

```
lib/
  types/
    index.ts          # TypeScript types
  data/
    mock/
      service.ts      # Mock data service
      data.ts         # Initial mock data
    firebase/
      service.ts      # Firebase service (later)
      config.ts       # Firebase config (later)
  providers/
    DataProvider.tsx  # React context provider
```

### Mock Service Features

- In-memory data store (Map or object)
- Simulated real-time updates (using setTimeout/setInterval)
- Same async API as Firebase
- Can simulate network delays
- Can simulate errors for testing

### Benefits of This Approach

- **Zero Firebase Setup**: Start coding immediately
- **Type Safety**: TypeScript ensures data consistency
- **Easy Migration**: Swap service in one place
- **Testable**: Can test all scenarios easily
- **Fast Iteration**: No network calls, instant updates

## Migration Path

When ready to add Firebase:

1. Set up Firebase project
2. Create `lib/data/firebase/service.ts` implementing same interface
3. Update `lib/providers/DataProvider.tsx` to use Firebase service
4. Add environment variables
5. Test real-time sync
6. Deploy

The UI components won't need any changes because they use the same interface.

## Next Steps

1. Create TypeScript types based on SPEC.md
2. Create mock data service with sample data
3. Create React Context provider
4. Start building UI components

