import mongoose, { Schema, Document } from 'mongoose';
import { ITask } from '../types/task';

export interface ITaskModel extends ITask, Document {}

const TaskSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  priority: { 
    type: String, 
    enum: ['low', 'medium', 'high'], 
    required: true 
  },
  status: { 
    type: String, 
    enum: ['todo', 'in-progress', 'done'], 
    default: 'todo',
    required: true 
  },
  assignee: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<ITaskModel>('Task', TaskSchema);
