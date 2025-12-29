/**
 * Example usage of the data layer
 * 
 * This file demonstrates how to use the DataProvider and useData hook
 * in your components. You can reference this when building your screens.
 */

'use client';

import React from 'react';
import { useData } from '@/lib/providers/DataProvider';
import { TaskStatus, Owner, Category, UnknownStatus } from '@/lib/types';

// Example: Tasks List Component
export function TasksListExample() {
  const { tasks, tasksLoading, createTask, updateTask, deleteTask } = useData();

  if (tasksLoading) {
    return <div>Loading tasks...</div>;
  }

  const handleCreateTask = async () => {
    try {
      await createTask({
        title: 'Example task',
        owner: Owner.Me,
        status: TaskStatus.Todo,
        category: Category.Other,
        pinned: false,
      });
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  const handleToggleDone = async (taskId: string, currentStatus: TaskStatus) => {
    const newStatus = currentStatus === TaskStatus.Done 
      ? TaskStatus.Todo 
      : TaskStatus.Done;
    
    await updateTask(taskId, { status: newStatus });
  };

  const handleChangeOwner = async (taskId: string, newOwner: Owner) => {
    await updateTask(taskId, { owner: newOwner });
  };

  return (
    <div>
      <button onClick={handleCreateTask}>Add Task</button>
      
      <div>
        <h2>Tasks ({tasks.length})</h2>
        {tasks.map((task) => (
          <div key={task.id} style={{ padding: '1rem', border: '1px solid #ccc', margin: '0.5rem 0' }}>
            <h3>{task.pinned && '📌 '}{task.title}</h3>
            <p>Owner: {task.owner}</p>
            <p>Status: {task.status}</p>
            <p>Category: {task.category}</p>
            {task.dueDate && <p>Due: {task.dueDate.toLocaleDateString()}</p>}
            
            <button onClick={() => handleToggleDone(task.id, task.status)}>
              {task.status === TaskStatus.Done ? 'Mark Undone' : 'Mark Done'}
            </button>
            
            <select 
              value={task.owner} 
              onChange={(e) => handleChangeOwner(task.id, e.target.value as Owner)}
            >
              <option value={Owner.Me}>Me</option>
              <option value={Owner.Wife}>Wife</option>
              <option value={Owner.Both}>Both</option>
            </select>
            
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Example: Unknowns List Component
export function UnknownsListExample() {
  const { unknowns, unknownsLoading, createUnknown, updateUnknown, deleteUnknown } = useData();

  if (unknownsLoading) {
    return <div>Loading unknowns...</div>;
  }

  const handleCreateUnknown = async () => {
    await createUnknown({
      question: 'Example question?',
      decideByDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      owner: Owner.Both,
      status: UnknownStatus.Open,
      category: Category.Other,
    });
  };

  const handleResolve = async (unknownId: string) => {
    await updateUnknown(unknownId, { 
      status: UnknownStatus.Resolved,
      notes: 'Resolved with example solution',
    });
  };

  return (
    <div>
      <button onClick={handleCreateUnknown}>Add Unknown</button>
      
      <div>
        <h2>Unknowns ({unknowns.length})</h2>
        {unknowns
          .filter(u => u.status === UnknownStatus.Open)
          .sort((a, b) => a.decideByDate.getTime() - b.decideByDate.getTime())
          .map((unknown) => (
            <div key={unknown.id} style={{ padding: '1rem', border: '1px solid #ccc', margin: '0.5rem 0' }}>
              <h3>{unknown.question}</h3>
              <p>Decide by: {unknown.decideByDate.toLocaleDateString()}</p>
              <p>Owner: {unknown.owner}</p>
              <p>Category: {unknown.category}</p>
              {unknown.notes && <p>Notes: {unknown.notes}</p>}
              
              <button onClick={() => handleResolve(unknown.id)}>Resolve</button>
              <button onClick={() => deleteUnknown(unknown.id)}>Delete</button>
            </div>
          ))}
      </div>
    </div>
  );
}

// Example: Decisions List Component
export function DecisionsListExample() {
  const { decisions, decisionsLoading, createDecision } = useData();

  if (decisionsLoading) {
    return <div>Loading decisions...</div>;
  }

  const handleCreateDecision = async () => {
    await createDecision({
      decisionText: 'We decided on example option',
      why: 'Because it makes sense',
      date: new Date(),
      category: Category.Other,
      followUps: [],
    });
  };

  return (
    <div>
      <button onClick={handleCreateDecision}>Add Decision</button>
      
      <div>
        <h2>Decisions ({decisions.length})</h2>
        {decisions
          .sort((a, b) => b.date.getTime() - a.date.getTime()) // Newest first
          .map((decision) => (
            <div key={decision.id} style={{ padding: '1rem', border: '1px solid #ccc', margin: '0.5rem 0' }}>
              <h3>{decision.decisionText}</h3>
              <p>Date: {decision.date.toLocaleDateString()}</p>
              <p>Category: {decision.category}</p>
              {decision.why && <p>Why: {decision.why}</p>}
              {decision.followUps.length > 0 && (
                <p>Follow-ups: {decision.followUps.length} task(s)</p>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}

// Example: App Root with DataProvider
export function AppExample() {
  // In real app, get spaceId from URL params: ?space=<id>
  const spaceId = 'default-space';

  return (
    <div>
      <h1>BabyOps Example</h1>
      <TasksListExample />
      <UnknownsListExample />
      <DecisionsListExample />
    </div>
  );
}

