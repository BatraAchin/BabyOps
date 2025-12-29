'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DataService, Task, Unknown, Decision } from '@/lib/types';
import { mockDataService } from '@/lib/data/mock/service';

interface DataContextValue {
  // Data
  tasks: Task[];
  unknowns: Unknown[];
  decisions: Decision[];
  
  // Loading states
  tasksLoading: boolean;
  unknownsLoading: boolean;
  decisionsLoading: boolean;
  
  // Actions
  createTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Task>;
  updateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  
  createUnknown: (unknown: Omit<Unknown, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Unknown>;
  updateUnknown: (unknownId: string, updates: Partial<Unknown>) => Promise<void>;
  deleteUnknown: (unknownId: string) => Promise<void>;
  
  createDecision: (decision: Omit<Decision, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Decision>;
  updateDecision: (decisionId: string, updates: Partial<Decision>) => Promise<void>;
  deleteDecision: (decisionId: string) => Promise<void>;
  
  // Service (for advanced usage)
  service: DataService;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

interface DataProviderProps {
  children: React.ReactNode;
  spaceId: string;
  service?: DataService; // Allow injecting different services (for testing or Firebase later)
}

export function DataProvider({ 
  children, 
  spaceId, 
  service = mockDataService 
}: DataProviderProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [unknowns, setUnknowns] = useState<Unknown[]>([]);
  const [decisions, setDecisions] = useState<Decision[]>([]);
  
  const [tasksLoading, setTasksLoading] = useState(true);
  const [unknownsLoading, setUnknownsLoading] = useState(true);
  const [decisionsLoading, setDecisionsLoading] = useState(true);

  // Subscribe to tasks
  useEffect(() => {
    setTasksLoading(true);
    const unsubscribe = service.subscribeToTasks(spaceId, (newTasks) => {
      setTasks(newTasks);
      setTasksLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, [spaceId, service]);

  // Subscribe to unknowns
  useEffect(() => {
    setUnknownsLoading(true);
    const unsubscribe = service.subscribeToUnknowns(spaceId, (newUnknowns) => {
      setUnknowns(newUnknowns);
      setUnknownsLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, [spaceId, service]);

  // Subscribe to decisions
  useEffect(() => {
    setDecisionsLoading(true);
    const unsubscribe = service.subscribeToDecisions(spaceId, (newDecisions) => {
      setDecisions(newDecisions);
      setDecisionsLoading(false);
    });

    return () => {
      unsubscribe();
    };
  }, [spaceId, service]);

  // Task actions
  const createTask = useCallback(
    (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
      return service.createTask(spaceId, task);
    },
    [spaceId, service]
  );

  const updateTask = useCallback(
    (taskId: string, updates: Partial<Task>) => {
      return service.updateTask(spaceId, taskId, updates);
    },
    [spaceId, service]
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      return service.deleteTask(spaceId, taskId);
    },
    [spaceId, service]
  );

  // Unknown actions
  const createUnknown = useCallback(
    (unknown: Omit<Unknown, 'id' | 'createdAt' | 'updatedAt'>) => {
      return service.createUnknown(spaceId, unknown);
    },
    [spaceId, service]
  );

  const updateUnknown = useCallback(
    (unknownId: string, updates: Partial<Unknown>) => {
      return service.updateUnknown(spaceId, unknownId, updates);
    },
    [spaceId, service]
  );

  const deleteUnknown = useCallback(
    (unknownId: string) => {
      return service.deleteUnknown(spaceId, unknownId);
    },
    [spaceId, service]
  );

  // Decision actions
  const createDecision = useCallback(
    (decision: Omit<Decision, 'id' | 'createdAt' | 'updatedAt'>) => {
      return service.createDecision(spaceId, decision);
    },
    [spaceId, service]
  );

  const updateDecision = useCallback(
    (decisionId: string, updates: Partial<Decision>) => {
      return service.updateDecision(spaceId, decisionId, updates);
    },
    [spaceId, service]
  );

  const deleteDecision = useCallback(
    (decisionId: string) => {
      return service.deleteDecision(spaceId, decisionId);
    },
    [spaceId, service]
  );

  const value: DataContextValue = {
    tasks,
    unknowns,
    decisions,
    tasksLoading,
    unknownsLoading,
    decisionsLoading,
    createTask,
    updateTask,
    deleteTask,
    createUnknown,
    updateUnknown,
    deleteUnknown,
    createDecision,
    updateDecision,
    deleteDecision,
    service,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

// Hook to use the data context
export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}

