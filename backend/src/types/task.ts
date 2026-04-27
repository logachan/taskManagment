export type Priority = 'low' | 'medium' | 'high';
export type Status = 'todo' | 'in-progress' | 'done';

export interface ITask {
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  assignee: string;
  createdAt: Date;
}

export interface ITaskDocument extends ITask {
  _id: string;
}
