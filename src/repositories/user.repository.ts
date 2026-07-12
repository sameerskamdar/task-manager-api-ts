import User from "../models/user.model.js";
import { IUser } from "../interfaces/IUser.js";

export const findAllUsers = () => {
    return User.find();
};

export const createUser = (user: IUser) => {
    return User.create(user);
};

export const findUserById = (id: string) => {
    return User.findById(id);
};

export const findUserByEmail = (email: string) => {
    return User.findOne({ email });
};

export const updateUser = (
    id: string,
    user: Partial<IUser>
) => {
    return User.findByIdAndUpdate(
        id,
        user,
        {
            new: true,
            runValidators: true
        }
    );
};

export const deleteUser = (id: string) => {
    return User.findByIdAndDelete(id);
};