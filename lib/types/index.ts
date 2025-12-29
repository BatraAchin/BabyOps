// Enums
export enum Owner {
  Me = 'Me',
  Wife = 'Wife',
  Both = 'Both',
}

export enum TaskStatus {
  Todo = 'Todo',
  Doing = 'Doing',
  Waiting = 'Waiting',
  Done = 'Done',
}

export enum UnknownStatus {
  Open = 'Open',
  Resolved = 'Resolved',
  Archived = 'Archived',
}

export enum Category {
  Medical = 'Medical',
  Admin = 'Admin',
  Home = 'Home',
  Gear = 'Gear',
  Childcare = 'Childcare',
  Money = 'Money',
  Family = 'Family',
  Other = 'Other',
}

// Timestamps interface
export interface Timestamps {
  createdAt: Date;
  updatedAt: Date;
}

// Task
export interface Task extends Timestamps {
  id: string;
  title: string;
  owner: Owner;
  dueDate?: Date;
  status: TaskStatus;
  nextAction?: string;
  category: Category;
  pinned: boolean;
}

// Unknown
export interface Unknown extends Timestamps {
  id: string;
  question: string;
  decideByDate: Date;
  owner: Owner;
  notes?: string;
  status: UnknownStatus;
  category: Category;
}

// Decision
export interface Decision extends Timestamps {
  id: string;
  decisionText: string;
  why?: string;
  date: Date;
  category: Category;
  followUps: string[]; // Array of task IDs
}

// Data Service Interface
export interface DataService {
  // Tasks
  getTasks(spaceId: string): Promise<Task[]>;
  subscribeToTasks(spaceId: string, callback: (tasks: Task[]) => void): () => void;
  createTask(spaceId: string, task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task>;
  updateTask(spaceId: string, taskId: string, updates: Partial<Task>): Promise<void>;
  deleteTask(spaceId: string, taskId: string): Promise<void>;

  // Unknowns
  getUnknowns(spaceId: string): Promise<Unknown[]>;
  subscribeToUnknowns(spaceId: string, callback: (unknowns: Unknown[]) => void): () => void;
  createUnknown(spaceId: string, unknown: Omit<Unknown, 'id' | 'createdAt' | 'updatedAt'>): Promise<Unknown>;
  updateUnknown(spaceId: string, unknownId: string, updates: Partial<Unknown>): Promise<void>;
  deleteUnknown(spaceId: string, unknownId: string): Promise<void>;

  // Decisions
  getDecisions(spaceId: string): Promise<Decision[]>;
  subscribeToDecisions(spaceId: string, callback: (decisions: Decision[]) => void): () => void;
  createDecision(spaceId: string, decision: Omit<Decision, 'id' | 'createdAt' | 'updatedAt'>): Promise<Decision>;
  updateDecision(spaceId: string, decisionId: string, updates: Partial<Decision>): Promise<void>;
  deleteDecision(spaceId: string, decisionId: string): Promise<void>;
}

