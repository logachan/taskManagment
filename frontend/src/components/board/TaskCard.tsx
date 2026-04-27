import { ITask } from '@/types/task';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Trash2, MoveRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskCardProps {
  task: ITask;
  onUpdateStatus: (id: string, currentStatus: string) => void;
  onDelete: (id: string) => void;
}

export const TaskCard = ({ task, onUpdateStatus, onDelete }: TaskCardProps) => {
  const priorityColors = {
    low: 'bg-green-100 text-green-800 hover:bg-green-100',
    medium: 'bg-amber-100 text-amber-800 hover:bg-amber-100',
    high: 'bg-red-100 text-red-800 hover:bg-red-100',
  };

  const nextStatusMap: Record<string, string> = {
    todo: 'in-progress',
    'in-progress': 'done',
    done: '',
  };

  const nextStatus = nextStatusMap[task.status];

  return (
    <Card className="shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group bg-white/80 backdrop-blur-sm border-slate-200/50">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <Badge className={cn("capitalize border-none font-semibold px-2.5 py-0.5 rounded-full shadow-sm", priorityColors[task.priority])}>
            {task.priority}
          </Badge>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100 bg-slate-50 hover:bg-red-50 rounded-full"
            onClick={() => onDelete(task._id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
        <CardTitle className="text-lg mt-3 font-bold tracking-tight text-slate-800">{task.title}</CardTitle>
        <CardDescription className="line-clamp-2 text-slate-500 leading-relaxed">{task.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Assignee:</span>
          <span className="ml-2 italic">{task.assignee}</span>
        </div>
      </CardContent>
      <CardFooter className="pt-0 flex justify-end">
        {nextStatus && (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => onUpdateStatus(task._id, nextStatus)}
            className="text-xs font-semibold flex items-center gap-2 rounded-full border-indigo-100 bg-indigo-50/30 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all duration-300"
          >
            Move to {nextStatus.replace('-', ' ')}
            <MoveRight className="h-3 w-3" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};
