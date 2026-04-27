import { z } from 'zod';

export const createTaskSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  priority: z.enum(['low', 'medium', 'high']),
  status: z.enum(['todo', 'in-progress', 'done']),
  assignee: z.string().min(1, 'Assignee is required'),
});

export const updateStatusSchema = z.object({
  status: z.enum(['todo', 'in-progress', 'done']),
});
