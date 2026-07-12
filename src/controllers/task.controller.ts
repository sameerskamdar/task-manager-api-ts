import { Request, Response } from "express";
import * as service from "../services/task.service.js";
import { ITask } from "../interfaces/ITask.js";

export const getTasks = async (req: Request, res: Response<ITask[]>) => {
    const tasks: ITask[] = await service.getTasks();
    res.json(tasks);
}

export const createTask = async (req: Request, res: Response<ITask>) => {
    const task: ITask = await service.createTask(req.body);
    res.status(201).json(task);
}

export const getTaskById = async (req: Request<{ id: string }>,
    res: Response<ITask | null | { message: string }>) => {
    const id: string = req.params.id;
    const task: ITask | null = await service.getTaskById(id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
}   

export const updateTask = async (req: Request<{ id: string }>,
    res: Response<ITask | null | { message: string }>) => {
    const allowedUpdates = ["description", "completed"];
    const updates = Object.keys(req.body);
    const isValidOperation = updates.every((update) => allowedUpdates.includes(update));

    if (!isValidOperation) {
        return res.status(400).json({ message: "Invalid updates!" });
    }   
    
    const id: string = req.params.id;
    const task: Partial<ITask> = req.body;
    const updatedTask: ITask | null = await service.updateTask(id, task);

    if (!updatedTask) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json(updatedTask);
}

export const deleteTask = async (req: Request<{ id: string }>,
    res: Response<{ message: string }>) => {
    const id: string = req.params.id;
    const deletedTask: ITask | null = await service.deleteTask(id);

    if (!deletedTask) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
}   