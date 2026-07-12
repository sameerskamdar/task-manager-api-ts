import Task from "../models/task.model.js";
import { ITask } from "../interfaces/ITask.js";

export const findAllTasks = () => Task.find({}, { description: 1, completed: 1 });

export const createTask = (task: ITask) => Task.create(task);

export const getTaskById = (id: string) => Task.findById(id);

export const updateTask = (id: string, task: Partial<ITask>) => Task.findByIdAndUpdate(id, task, { new: true, runValidators: true });

export const deleteTask = (id: string) => Task.findByIdAndDelete(id);