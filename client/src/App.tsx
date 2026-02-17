import { useState, useEffect } from 'react';
import { Plus, ListChecks, Loader2, Target } from 'lucide-react';
import { getAllTasks, createTask, toggleTask, deleteTask } from './api';
import TaskItem from './components/TaskItem';
import './App.css';

interface Task {
  id: number;
  label: string;
  isDone: boolean;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await getAllTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    try {
      const newTask = await createTask(inputValue);
      setTasks([...tasks, newTask]);
      setInputValue("");
    } catch (err) { alert("Erreur ajout"); }
  };

  const handleToggle = async (id: number) => {
    try {
      const updated = await toggleTask(id);
      setTasks(tasks.map(t => t.id === id ? updated : t));
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) { console.error(err); }
  };

  const remaining = tasks.filter(t => !t.isDone).length;

  return (
    <div className="app-container">
      <div className="glass-card">
        <header className="app-header">
          <div className="logo-section">
            <Target size={36} strokeWidth={2.5} />
            <h1>TaskVibe</h1>
          </div>
        </header>

        <form onSubmit={handleAdd} className="add-form">
          <input 
            type="text" 
            className="task-input" 
            placeholder="Quelle est la priorité ?" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="btn-add">
            <Plus size={28} />
          </button>
        </form>

        {isLoading ? (
          <div className="loader-container">
            <Loader2 className="spin" size={40} />
          </div>
        ) : (
          <div className="task-list">
            {tasks.length === 0 && (
              <p style={{ textAlign: 'center', color: '#b2bec3' }}>Bravo, tout est fait ! ✨</p>
            )}
            {tasks.map(task => (
              <TaskItem 
                key={task.id} 
                task={task} 
                onToggle={handleToggle} 
                onDelete={handleDelete} 
              />
            ))}
          </div>
        )}

        <div className="status-info">
          <span>{remaining} tâches restantes</span>
          <span style={{ fontWeight: 'bold' }}>
            {tasks.length > 0 ? Math.round(((tasks.length - remaining) / tasks.length) * 100) : 0}% complété
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;