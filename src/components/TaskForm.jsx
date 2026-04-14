import { useState, useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

const TaskForm = () => {
  const { addTask } = useContext(TaskContext);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [priority, setPriority] = useState('Medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask({ title, desc, priority });
    setTitle(''); setDesc('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input 
          className="bg-slate-900 border border-slate-700 p-3 rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none"
          placeholder="Task Title..." 
          value={title} onChange={(e) => setTitle(e.target.value)} required 
        />
        <select 
          className="bg-slate-900 border border-slate-700 p-3 rounded-lg outline-none"
          value={priority} onChange={(e) => setPriority(e.target.value)}
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>
      </div>
      <textarea 
        className="w-full bg-slate-900 border border-slate-700 p-3 rounded-lg mt-4 h-24 outline-none focus:ring-2 focus:ring-cyan-500"
        placeholder="Add Description..."
        value={desc} onChange={(e) => setDesc(e.target.value)}
      />
      <button className="w-full mt-4 bg-gradient-to-r from-cyan-500 to-blue-600 p-3 rounded-lg font-bold hover:opacity-90 transition">
        Add Task
      </button>
    </form>
  );
};

export default TaskForm;