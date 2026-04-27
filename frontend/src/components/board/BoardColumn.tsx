import { ITask } from '@/types/task';
import { TaskCard } from './TaskCard';

interface BoardColumnProps {
  title: string;
  tasks: ITask[];
  onUpdateStatus: (id: string, nextStatus: string) => void;
  onDelete: (id: string) => void;
}

export const BoardColumn = ({ title, tasks, onUpdateStatus, onDelete }: BoardColumnProps) => {
  return (
    <div className="flex flex-col gap-4 min-h-[500px] bg-slate-50/50 rounded-xl p-4 border border-dashed">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-slate-700 uppercase tracking-wider text-sm flex items-center gap-2">
          {title}
          <span className="bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full text-xs font-bold">
            {tasks.length}
          </span>
        </h3>
      </div>
      <div className="flex flex-col gap-4">
        {tasks.map((task) => (
          <TaskCard 
            key={task._id} 
            task={task} 
            onUpdateStatus={onUpdateStatus}
            onDelete={onDelete}
          />
        ))}
        {tasks.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-muted-foreground border-2 border-dashed border-slate-200 rounded-lg bg-white/30">
            <p className="text-sm">No tasks yet</p>
          </div>
        )}
      </div>
    </div>
  );
};
