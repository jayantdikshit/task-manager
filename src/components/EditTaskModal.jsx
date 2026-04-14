import { useState, useContext, useEffect } from 'react';
import { TaskContext } from '../context/TaskContext';

const EditTaskModal = ({ task, isOpen, onClose }) => {
  const { updateTask } = useContext(TaskContext);
  const [formData, setFormData] = useState({ title: '', desc: '', priority: '' });

  useEffect(() => {
    if (task) setFormData({ title: task.title, desc: task.desc, priority: task.priority });
  }, [task]);

  if (!isOpen) return null;

  const handleUpdate = (e) => {
    e.preventDefault();
    updateTask({ ...task, ...formData });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 p-8 rounded-2xl w-full max-w-md border border-slate-700 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-6">Edit Task Details</h2>
        
        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="text-xs text-slate-400 uppercase font-bold">Title</label>
            <input 
              className="w-full bg-slate-900 border border-slate-700 p-3 rounded-lg mt-1 outline-none focus:ring-2 focus:ring-cyan-500"
              value={formData.title} 
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required 
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 uppercase font-bold">Priority</label>
            <select 
              className="w-full bg-slate-900 border border-slate-700 p-3 rounded-lg mt-1 outline-none"
              value={formData.priority} 
              onChange={(e) => setFormData({...formData, priority: e.target.value})}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div>
            <label className="text-xs text-slate-400 uppercase font-bold">Description</label>
            <textarea 
              className="w-full bg-slate-900 border border-slate-700 p-3 rounded-lg mt-1 h-24 outline-none focus:ring-2 focus:ring-cyan-500"
              value={formData.desc} 
              onChange={(e) => setFormData({...formData, desc: e.target.value})}
            />
          </div>

          <div className="flex gap-3 mt-6">
            <button type="button" onClick={onClose} className="flex-1 bg-slate-700 p-3 rounded-lg font-bold hover:bg-slate-600">Cancel</button>
            <button type="submit" className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 p-3 rounded-lg font-bold">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTaskModal;