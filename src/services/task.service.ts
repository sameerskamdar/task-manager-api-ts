import * as repository from "../repositories/task.repository.js";
import { ITask } from "../interfaces/ITask.js";

export const getTasks = () => repository.findAllTasks();

export const createTask = (task: ITask) => repository.createTask(task);

export const getTaskById = (id: string) => repository.getTaskById(id);

export const updateTask = (id: string, task: Partial<ITask>) => repository.updateTask(id, task);

export const deleteTask = (id: string) => repository.deleteTask(id);