import { createContext, useState, useEffect } from 'react';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  // Local Storage se data fetch karna [cite: 28]
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });


  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    const newTask = { 
      ...task, 
      id: Date.now(), 
      createdAt: new Date().toISOString() 
    };
    setTasks([newTask, ...tasks]);
  };

  const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id)); // [cite: 20]

  const updateTask = (updatedTask) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t)); // [cite: 21]
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, deleteTask, updateTask }}>
      {children}
    </TaskContext.Provider>
  );
};