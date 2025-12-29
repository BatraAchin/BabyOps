# Data Layer

This directory contains the data layer implementation for BabyOps, following the strategy outlined in `MOCK_DATA_STRATEGY.md`.

## Structure

```
lib/
  types/
    index.ts          # TypeScript types and interfaces
  data/
    mock/
      service.ts      # Mock data service (in-memory)
      data.ts         # Sample mock data
    firebase/
      service.ts      # Firebase service (to be implemented)
      config.ts       # Firebase config (to be implemented)
  providers/
    DataProvider.tsx  # React Context provider
```

## Usage

### 1. Wrap your app with DataProvider

```tsx
import { DataProvider } from '@/lib/providers/DataProvider';

export default function RootLayout({ children }) {
  const spaceId = 'default-space'; // Get from URL params in real app
  
  return (
    <DataProvider spaceId={spaceId}>
      {children}
    </DataProvider>
  );
}
```

### 2. Use the `useData` hook in components

```tsx
'use client';

import { useData } from '@/lib/providers/DataProvider';
import { TaskStatus, Owner, Category } from '@/lib/types';

export function TasksList() {
  const { tasks, tasksLoading, createTask, updateTask } = useData();

  if (tasksLoading) {
    return <div>Loading...</div>;
  }

  const handleCreateTask = async () => {
    await createTask({
      title: 'New task',
      owner: Owner.Me,
      status: TaskStatus.Todo,
      category: Category.Other,
      pinned: false,
    });
  };

  const handleMarkDone = async (taskId: string) => {
    await updateTask(taskId, { status: TaskStatus.Done });
  };

  return (
    <div>
      <button onClick={handleCreateTask}>Add Task</button>
      {tasks.map((task) => (
        <div key={task.id}>
          <h3>{task.title}</h3>
          <button onClick={() => handleMarkDone(task.id)}>Mark Done</button>
        </div>
      ))}
    </div>
  );
}
```

## Features

### Real-time Updates
The mock service simulates real-time updates. When you call `createTask`, `updateTask`, etc., all subscribed components automatically receive the updated data.

### Type Safety
All types are defined in `lib/types/index.ts`. TypeScript will catch type errors at compile time.

### Easy Migration to Firebase
When ready to switch to Firebase:
1. Create `lib/data/firebase/service.ts` implementing the `DataService` interface
2. Update `DataProvider` to use Firebase service instead of mock service
3. No component changes needed!

## Mock Data

The mock data service includes sample data for:
- 6 tasks (various statuses, owners, categories)
- 4 unknowns (various decide-by dates)
- 3 decisions (with follow-up tasks)

All data is stored in memory and persists for the session. Refresh the page to reset to initial mock data.

## Next Steps

1. Set up Next.js project structure
2. Create UI components using `useData` hook
3. Build screens according to Milestone1.MD
4. Later: Swap mock service for Firebase service

