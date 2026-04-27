"use client";

import { useEffect, useState, useCallback } from 'react';
import { BoardColumn } from '@/components/board/BoardColumn';
import { CreateTaskForm } from '@/components/forms/CreateTaskForm';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { taskService } from '@/services/taskService';
import { ITask, CreateTaskInput, Status } from '@/types/task';
import { useSocket } from '@/hooks/use-socket';
import { Plus, RefreshCw, Layout } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

export default function KanbanBoard() {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (error) {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSocketEvent = useCallback((event: string, data: any) => {
    console.log('Socket event:', event, data);
    switch (event) {
      case 'task:created':
        setTasks((prev) => [data, ...prev]);
        toast.success(`Task "${data.title}" created!`);
        break;
      case 'task:updated':
        setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
        break;
      case 'task:deleted':
        setTasks((prev) => prev.filter((t) => t._id !== data));
        toast.error('Task deleted');
        break;
    }
  }, []);

  useSocket(handleSocketEvent);

  const handleCreateTask = async (taskData: CreateTaskInput) => {
    try {
      await taskService.createTask(taskData);
      setIsDialogOpen(false);
    } catch (error: any) {
      toast.error(error.message || 'Failed to create task');
    }
  };

  const handleUpdateStatus = async (id: string, nextStatus: string) => {
    try {
      await taskService.updateTaskStatus(id, nextStatus as Status);
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    try {
      await taskService.deleteTask(id);
    } catch (error) {
      toast.error('Failed to delete task');
    }
  };

  const columns = [
    { title: 'To Do', status: 'todo' },
    { title: 'In Progress', status: 'in-progress' },
    { title: 'Done', status: 'done' },
  ];

  return (
    <main className="min-h-screen bg-[#f8fafc] p-6 lg:p-12">
      <Toaster position="top-right" />
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Layout className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 italic">Task Management</h1>
              <p className="text-muted-foreground text-sm">Real-time Task Management Board</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={fetchTasks} disabled={loading}>
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger render={
                <Button className="bg-indigo-600 hover:bg-indigo-700">
                  <Plus className="mr-2 h-4 w-4" /> Create Task
                </Button>
              } />
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Add New Task</DialogTitle>
                </DialogHeader>
                <CreateTaskForm 
                  onSubmit={handleCreateTask} 
                  onCancel={() => setIsDialogOpen(false)} 
                />
              </DialogContent>
            </Dialog>
          </div>
        </header>

        {/* Board */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[600px] bg-slate-100 rounded-xl"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {columns.map((col) => (
              <BoardColumn
                key={col.status}
                title={col.title}
                tasks={tasks.filter((t) => t.status === col.status)}
                onUpdateStatus={handleUpdateStatus}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
