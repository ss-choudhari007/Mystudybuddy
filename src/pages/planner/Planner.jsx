import React, { useState } from 'react';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { Calendar, Plus, CheckCircle2, Circle } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function Planner() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Complete React assignment', completed: false },
    { id: 2, title: 'Study Calculus Chapters 3-4', completed: true },
    { id: 3, title: 'Read System Design article', completed: false }
  ]);
  const [newTask, setNewTask] = useState('');

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), title: newTask, completed: false }]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="pb-10 animate-in fade-in duration-500 max-w-3xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2 flex items-center gap-3">
          <Calendar className="text-primary" /> Study Planner
        </h1>
        <p className="text-text-muted">Plan your goals for the day.</p>
      </header>

      <div className="bg-surface border border-slate-700/50 p-6 rounded-2xl shadow-lg mb-8">
        <form onSubmit={handleAddTask} className="flex gap-4 items-center">
          <Input 
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a new study goal..."
            className="flex-1"
          />
          <Button type="submit">
            <Plus size={20} className="mr-1" /> Add Task
          </Button>
        </form>
      </div>

      <div className="space-y-3">
        {tasks.map(task => (
          <div 
            key={task.id} 
            className={cn(
              "bg-surface border border-slate-700/50 p-4 rounded-xl flex items-center gap-4 transition-all hover:border-primary/50 cursor-pointer",
              task.completed && "opacity-60"
            )}
            onClick={() => toggleTask(task.id)}
          >
            <button className="focus:outline-none text-primary">
              {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} className="text-slate-500" />}
            </button>
            <span className={cn(
              "text-lg transition-all",
              task.completed ? "text-text-muted line-through" : "text-text"
            )}>
              {task.title}
            </span>
          </div>
        ))}
        {tasks.length === 0 && (
          <p className="text-center text-text-muted py-8">No tasks planned yet. Add one above!</p>
        )}
      </div>
    </div>
  );
}
