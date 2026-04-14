import { useContext, useState } from 'react';
import { TaskContext } from '../context/TaskContext';
import TaskItem from './TaskItem';

const TaskList = ({ onEdit }) => {
  const { tasks } = useContext(TaskContext);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('Newest');

 
  const filteredTasks = tasks
    .filter(t => t.title.toLowerCase().includes(search.toLowerCase())) // Search by title [cite: 17]
    .filter(t => (filter === 'All' ? true : t.priority === filter)) // Filter by priority [cite: 18]
    .sort((a, b) => { // Sort by newest/oldest 
      const dateA = new Date(a.createdAt);
      const dateB = new Date(b.createdAt);
      if (sort === 'Newest') return dateB - dateA;
      return dateA - dateB;
    });

  return (
    <div className="mt-10">
   
      <div className="flex flex-col md:flex-row gap-4 mb-8 bg-slate-900/50 p-4 rounded-xl border border-slate-800">
        
        {/* Search Input [cite: 17] */}
        <input 
          type="text" 
          placeholder="Search tasks..."
          className="flex-1 bg-slate-800 border border-slate-700 p-2 rounded-lg outline-none focus:ring-1 focus:ring-cyan-500 text-white"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

       
        <select 
          className="bg-slate-800 border border-slate-700 p-2 rounded-lg outline-none text-white cursor-pointer"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

   
        <select 
          className="bg-slate-800 border border-slate-700 p-2 rounded-lg outline-none text-white cursor-pointer"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="Newest">Newest First</option>
          <option value="Oldest">Oldest First</option>
        </select>
      </div>

   
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTasks.map(task => (
          <TaskItem key={task.id} task={task} onEdit={onEdit} />
        ))}
      </div>
      
  
      {filteredTasks.length === 0 && (
        <div className="text-center py-20 bg-slate-900/30 rounded-2xl border border-dashed border-slate-800">
          <p className="text-slate-500">No tasks found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default TaskList;