import {
  DataService,
  Task,
  Unknown,
  Decision,
  Timestamps,
} from '@/lib/types';
import { mockTasks, mockUnknowns, mockDecisions } from './data';

// In-memory data store
interface SpaceData {
  tasks: Map<string, Task>;
  unknowns: Map<string, Unknown>;
  decisions: Map<string, Decision>;
}

const spaces = new Map<string, SpaceData>();

// Initialize default space with mock data
function initializeSpace(spaceId: string): SpaceData {
  const data: SpaceData = {
    tasks: new Map(mockTasks.map((task) => [task.id, task])),
    unknowns: new Map(mockUnknowns.map((unknown) => [unknown.id, unknown])),
    decisions: new Map(mockDecisions.map((decision) => [decision.id, decision])),
  };
  spaces.set(spaceId, data);
  return data;
}

function getSpaceData(spaceId: string): SpaceData {
  if (!spaces.has(spaceId)) {
    return initializeSpace(spaceId);
  }
  return spaces.get(spaceId)!;
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function createTimestamps(): Timestamps {
  const now = new Date();
  return {
    createdAt: now,
    updatedAt: now,
  };
}

// Simulate network delay (optional, can be removed for instant updates)
const SIMULATE_DELAY = false;
const DELAY_MS = 50;

function delay<T>(value: T): Promise<T> {
  if (!SIMULATE_DELAY) {
    return Promise.resolve(value);
  }
  return new Promise((resolve) => setTimeout(() => resolve(value), DELAY_MS));
}

// Notify subscribers of changes
function notifySubscribers<T>(
  subscribers: Set<(data: T[]) => void>,
  getData: () => T[]
) {
  const data = getData();
  subscribers.forEach((callback) => {
    // Use setTimeout to simulate async behavior
    setTimeout(() => callback(data), 0);
  });
}

export class MockDataService implements DataService {
  private taskSubscribers = new Map<string, Set<(tasks: Task[]) => void>>();
  private unknownSubscribers = new Map<string, Set<(unknowns: Unknown[]) => void>>();
  private decisionSubscribers = new Map<string, Set<(decisions: Decision[]) => void>>();

  // Tasks
  async getTasks(spaceId: string): Promise<Task[]> {
    const spaceData = getSpaceData(spaceId);
    return delay(Array.from(spaceData.tasks.values()));
  }

  subscribeToTasks(spaceId: string, callback: (tasks: Task[]) => void): () => void {
    if (!this.taskSubscribers.has(spaceId)) {
      this.taskSubscribers.set(spaceId, new Set());
    }
    const subscribers = this.taskSubscribers.get(spaceId)!;
    subscribers.add(callback);

    // Immediately call with current data
    this.getTasks(spaceId).then(callback);

    // Return unsubscribe function
    return () => {
      subscribers.delete(callback);
      if (subscribers.size === 0) {
        this.taskSubscribers.delete(spaceId);
      }
    };
  }

  async createTask(spaceId: string, task: Omit<Task, 'id' | 'timestamps'>): Promise<Task> {
    const spaceData = getSpaceData(spaceId);
    const newTask: Task = {
      ...task,
      id: generateId(),
      ...createTimestamps(),
    };
    spaceData.tasks.set(newTask.id, newTask);
    
    notifySubscribers(this.taskSubscribers.get(spaceId), () =>
      Array.from(spaceData.tasks.values())
    );
    
    return delay(newTask);
  }

  async updateTask(spaceId: string, taskId: string, updates: Partial<Task>): Promise<void> {
    const spaceData = getSpaceData(spaceId);
    const task = spaceData.tasks.get(taskId);
    if (!task) {
      throw new Error(`Task ${taskId} not found`);
    }
    
    const updatedTask: Task = {
      ...task,
      ...updates,
      updatedAt: new Date(),
    };
    spaceData.tasks.set(taskId, updatedTask);
    
    notifySubscribers(this.taskSubscribers.get(spaceId), () =>
      Array.from(spaceData.tasks.values())
    );
    
    return delay(undefined);
  }

  async deleteTask(spaceId: string, taskId: string): Promise<void> {
    const spaceData = getSpaceData(spaceId);
    spaceData.tasks.delete(taskId);
    
    notifySubscribers(this.taskSubscribers.get(spaceId), () =>
      Array.from(spaceData.tasks.values())
    );
    
    return delay(undefined);
  }

  // Unknowns
  async getUnknowns(spaceId: string): Promise<Unknown[]> {
    const spaceData = getSpaceData(spaceId);
    return delay(Array.from(spaceData.unknowns.values()));
  }

  subscribeToUnknowns(spaceId: string, callback: (unknowns: Unknown[]) => void): () => void {
    if (!this.unknownSubscribers.has(spaceId)) {
      this.unknownSubscribers.set(spaceId, new Set());
    }
    const subscribers = this.unknownSubscribers.get(spaceId)!;
    subscribers.add(callback);

    // Immediately call with current data
    this.getUnknowns(spaceId).then(callback);

    // Return unsubscribe function
    return () => {
      subscribers.delete(callback);
      if (subscribers.size === 0) {
        this.unknownSubscribers.delete(spaceId);
      }
    };
  }

  async createUnknown(spaceId: string, unknown: Omit<Unknown, 'id' | 'timestamps'>): Promise<Unknown> {
    const spaceData = getSpaceData(spaceId);
    const newUnknown: Unknown = {
      ...unknown,
      id: generateId(),
      ...createTimestamps(),
    };
    spaceData.unknowns.set(newUnknown.id, newUnknown);
    
    notifySubscribers(this.unknownSubscribers.get(spaceId), () =>
      Array.from(spaceData.unknowns.values())
    );
    
    return delay(newUnknown);
  }

  async updateUnknown(spaceId: string, unknownId: string, updates: Partial<Unknown>): Promise<void> {
    const spaceData = getSpaceData(spaceId);
    const unknown = spaceData.unknowns.get(unknownId);
    if (!unknown) {
      throw new Error(`Unknown ${unknownId} not found`);
    }
    
    const updatedUnknown: Unknown = {
      ...unknown,
      ...updates,
      updatedAt: new Date(),
    };
    spaceData.unknowns.set(unknownId, updatedUnknown);
    
    notifySubscribers(this.unknownSubscribers.get(spaceId), () =>
      Array.from(spaceData.unknowns.values())
    );
    
    return delay(undefined);
  }

  async deleteUnknown(spaceId: string, unknownId: string): Promise<void> {
    const spaceData = getSpaceData(spaceId);
    spaceData.unknowns.delete(unknownId);
    
    notifySubscribers(this.unknownSubscribers.get(spaceId), () =>
      Array.from(spaceData.unknowns.values())
    );
    
    return delay(undefined);
  }

  // Decisions
  async getDecisions(spaceId: string): Promise<Decision[]> {
    const spaceData = getSpaceData(spaceId);
    return delay(Array.from(spaceData.decisions.values()));
  }

  subscribeToDecisions(spaceId: string, callback: (decisions: Decision[]) => void): () => void {
    if (!this.decisionSubscribers.has(spaceId)) {
      this.decisionSubscribers.set(spaceId, new Set());
    }
    const subscribers = this.decisionSubscribers.get(spaceId)!;
    subscribers.add(callback);

    // Immediately call with current data
    this.getDecisions(spaceId).then(callback);

    // Return unsubscribe function
    return () => {
      subscribers.delete(callback);
      if (subscribers.size === 0) {
        this.decisionSubscribers.delete(spaceId);
      }
    };
  }

  async createDecision(spaceId: string, decision: Omit<Decision, 'id' | 'timestamps'>): Promise<Decision> {
    const spaceData = getSpaceData(spaceId);
    const newDecision: Decision = {
      ...decision,
      id: generateId(),
      ...createTimestamps(),
    };
    spaceData.decisions.set(newDecision.id, newDecision);
    
    notifySubscribers(this.decisionSubscribers.get(spaceId), () =>
      Array.from(spaceData.decisions.values())
    );
    
    return delay(newDecision);
  }

  async updateDecision(spaceId: string, decisionId: string, updates: Partial<Decision>): Promise<void> {
    const spaceData = getSpaceData(spaceId);
    const decision = spaceData.decisions.get(decisionId);
    if (!decision) {
      throw new Error(`Decision ${decisionId} not found`);
    }
    
    const updatedDecision: Decision = {
      ...decision,
      ...updates,
      updatedAt: new Date(),
    };
    spaceData.decisions.set(decisionId, updatedDecision);
    
    notifySubscribers(this.decisionSubscribers.get(spaceId), () =>
      Array.from(spaceData.decisions.values())
    );
    
    return delay(undefined);
  }

  async deleteDecision(spaceId: string, decisionId: string): Promise<void> {
    const spaceData = getSpaceData(spaceId);
    spaceData.decisions.delete(decisionId);
    
    notifySubscribers(this.decisionSubscribers.get(spaceId), () =>
      Array.from(spaceData.decisions.values())
    );
    
    return delay(undefined);
  }
}

// Export singleton instance
export const mockDataService = new MockDataService();

