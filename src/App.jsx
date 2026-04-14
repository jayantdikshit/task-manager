import { useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import EditTaskModal from './components/EditTaskModal';

function App() {
  const [selectedTask, setSelectedTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEditClick = (task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-cyan-500/30">
     
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 md:py-20">
       
        <header className="mb-16 text-center space-y-4">
          <div className="inline-block px-4 py-1.5 mb-4 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-bold tracking-widest uppercase animate-pulse">
            Productivity Reimagined
          </div>
          <h1 className="text-6xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 pb-2">
            Task Manager
          </h1>
        
          <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto font-light leading-relaxed">
            Streamline your workflow with our <span className="text-cyan-400 font-semibold">Efficient Management Dashboard.</span>
          </p>
        </header>

        <main className="grid grid-cols-1 gap-16">
         
          <section className="max-w-2xl mx-auto w-full group">
            <div className="relative p-[1px] rounded-3xl bg-gradient-to-b from-slate-700 to-transparent group-hover:from-cyan-500/50 transition-all duration-500">
              <div className="bg-slate-950 rounded-[23px] p-2">
                <TaskForm />
              </div>
            </div>
          </section>
          
         
          <section className="relative">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold flex items-center gap-3">
                <span className="w-1.5 h-8 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-full"></span>
                Active Projects
              </h2>
              <div className="h-[1px] flex-1 bg-slate-800 ml-6 hidden md:block"></div>
            </div>
            
            <TaskList onEdit={handleEditClick} />
          </section>
        </main>

       
        <EditTaskModal 
          task={selectedTask} 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
      </div>
    </div>
  );
}

export default App;