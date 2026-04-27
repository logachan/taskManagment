export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'in-progress' | 'done';

export interface ITask {
  _id: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  assignee: string;
  createdAt: string;
}

export type CreateTaskInput = Omit<ITask, '_id' | 'createdAt'>;
