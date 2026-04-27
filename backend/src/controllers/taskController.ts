import { Request, Response } from 'express';
import Task from '../models/Task';
import { createTaskSchema, updateStatusSchema } from '../config/validation';
import { getIO } from '../config/socket';

export const getTasks = async (req: Request, res: Response) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tasks' });
  }
};

export const createTask = async (req: Request, res: Response) => {
  try {
    const validatedData = createTaskSchema.parse(req.body);
    const task = new Task(validatedData);
    await task.save();

    getIO().emit('task:created', task);
    res.status(201).json(task);
  } catch (error: unknown) {
    if (error instanceof Error && error.name === 'ZodError') {
      return res.status(400).json({ errors: (error as any).errors });
    }
    res.status(500).json({ message: 'Error creating task' });
  }
};

export const updateTaskStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const validatedData = updateStatusSchema.parse(req.body);

    const task = await Task.findByIdAndUpdate(
      id,
      { status: validatedData.status },
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    getIO().emit('task:updated', task);
    res.json(task);
  } catch (error: unknown) {
    if (error instanceof Error && error.name === 'ZodError') {
      return res.status(400).json({ errors: (error as any).errors });
    }
    res.status(500).json({ message: 'Error updating task status' });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    getIO().emit('task:deleted', id);
    res.json({ message: 'Task deleted successfully', id });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting task' });
  }
};
