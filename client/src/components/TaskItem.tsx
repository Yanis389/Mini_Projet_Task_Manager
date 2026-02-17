import { CheckCircle2, Circle, Trash2 } from 'lucide-react';

interface Task {
  id: number;
  label: string;
  isDone: boolean;
}

interface TaskItemProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TaskItem = ({ task, onToggle, onDelete }: TaskItemProps) => {
  return (
    <div className={`task-item ${task.isDone ? 'done' : ''}`}>
      <div className="task-left" onClick={() => onToggle(task.id)}>
        <div className="icon-check">
          {task.isDone 
            ? <CheckCircle2 color="#00b894" size={22} /> 
            : <Circle color="#b2bec3" size={22} />
          }
        </div>
        <span className="task-text">{task.label}</span>
      </div>
      <button className="btn-delete" onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}>
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default TaskItem;