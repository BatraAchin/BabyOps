import { Task, Unknown, Decision, Owner, TaskStatus, UnknownStatus, Category } from '@/lib/types';

// Sample mock data for a space
export const mockTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Schedule prenatal checkup',
    owner: Owner.Me,
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    status: TaskStatus.Todo,
    category: Category.Medical,
    pinned: true,
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'task-2',
    title: 'Research car seats',
    owner: Owner.Wife,
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    status: TaskStatus.Doing,
    category: Category.Gear,
    pinned: true,
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'task-3',
    title: 'Update insurance for baby',
    owner: Owner.Both,
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
    status: TaskStatus.Todo,
    category: Category.Admin,
    pinned: false,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'task-4',
    title: 'Set up nursery furniture',
    owner: Owner.Me,
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    status: TaskStatus.Waiting,
    nextAction: 'Wait for delivery',
    category: Category.Home,
    pinned: false,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'task-5',
    title: 'Buy baby clothes (0-3 months)',
    owner: Owner.Wife,
    dueDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    status: TaskStatus.Todo,
    category: Category.Gear,
    pinned: true,
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'task-6',
    title: 'Create baby registry',
    owner: Owner.Both,
    status: TaskStatus.Done,
    category: Category.Admin,
    pinned: false,
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
  },
];

export const mockUnknowns: Unknown[] = [
  {
    id: 'unknown-1',
    question: 'Which hospital should we use for delivery?',
    decideByDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    owner: Owner.Both,
    status: UnknownStatus.Open,
    category: Category.Medical,
    notes: 'Need to compare options and insurance coverage',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'unknown-2',
    question: 'Should we hire a doula?',
    decideByDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    owner: Owner.Wife,
    status: UnknownStatus.Open,
    category: Category.Medical,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'unknown-3',
    question: 'What baby monitor system to get?',
    decideByDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000), // 21 days from now
    owner: Owner.Me,
    status: UnknownStatus.Open,
    category: Category.Gear,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'unknown-4',
    question: 'Daycare or nanny?',
    decideByDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
    owner: Owner.Both,
    status: UnknownStatus.Open,
    category: Category.Childcare,
    notes: 'Need to research costs and availability',
    createdAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
  },
];

export const mockDecisions: Decision[] = [
  {
    id: 'decision-1',
    decisionText: 'We will use cloth diapers',
    why: 'Better for environment and cost-effective long-term',
    date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    category: Category.Gear,
    followUps: ['task-5'],
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'decision-2',
    decisionText: 'Baby will sleep in our room for first 6 months',
    why: 'AAP recommendations and easier for night feeds',
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    category: Category.Home,
    followUps: [],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'decision-3',
    decisionText: 'We will start a 529 college savings plan',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    category: Category.Money,
    followUps: [],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
];

