import { model, Schema } from 'mongoose';
import { ITask } from '../interfaces/ITask.js';

const TaskSchema = new Schema<ITask>({
  description: { type: String, required: true },
  completed: { type: Boolean, default: false },
});

const Task = model<ITask>('Task', TaskSchema);

export default Task;