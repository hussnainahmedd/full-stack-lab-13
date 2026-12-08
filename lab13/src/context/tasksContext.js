import { createContext, useContext } from 'react';

// 1. Create the context. null = "no provider above"
export const TasksContext = createContext(null);

// 2. A custom hook for consumers: shorter to use, and gives a clear error if the provider is missing
export function useTasks() {
  const context = useContext(TasksContext);
  if (context === null) {
    throw new Error('useTasks must be used inside <TasksProvider>');
  }
  return context;
}
