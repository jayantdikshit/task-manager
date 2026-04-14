import { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

const TaskItem = ({ task, onEdit }) => {
  const { deleteTask } = useContext(TaskContext);


  const priorityStyles = {
    High: 'bg-red-500/20 text-red-400 border-red-500/50',
    Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
    Low: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50',
  };

  return (
    <div className="bg-slate-800 border border-slate-700 p-5 rounded-2xl shadow-lg hover:border-slate-500 transition-all group">
      <div className="flex justify-between items-start mb-3">
        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${priorityStyles[task.priority]}`}>
          {task.priority}
        </span>
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => onEdit(task)} className="text-slate-400 hover:text-cyan-400">Edit</button>
          <button onClick={() => deleteTask(task.id)} className="text-slate-400 hover:text-red-400">Delete</button>
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2">{task.title}</h3>
      <p className="text-slate-400 text-sm mb-4 line-clamp-2">{task.desc}</p>
      
      <div className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">
        Created: {new Date(task.createdAt).toLocaleDateString()}
      </div>
    </div>
  );
};

export default TaskItem;