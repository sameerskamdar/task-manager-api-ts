import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";

import * as repository from "../repositories/user.repository.js";
import * as sessionRepository from "../repositories/session.repository.js";
import {
    generateAccessToken,
    generateRefreshToken
} from "../utils/token.js";
import { IUser } from "../interfaces/IUser.js";

export const getUsers = () => {
    return repository.findAllUsers();
};

export const createUser = async (user: IUser) => {
    const createdUser = await repository.createUser(user);

    const token = jwt.sign(
        {
            _id: createdUser._id.toString()
        },
        process.env.JWT_ACCESS_SECRET as string
    );

    const userObject = createdUser.toObject();

    const {
        password: _password,
        ...userWithoutPassword
    } = userObject;

    return {
        user: userWithoutPassword,
        token
    };
};

export const getUserById = (id: string) => {
    return repository.findUserById(id);
};

export const updateUser = (
    id: string,
    user: Partial<IUser>
) => {
    return repository.updateUser(id, user);
};

export const deleteUser = (id: string) => {
    return repository.deleteUser(id);
};

export const authenticateUser = async (
    email: string,
    password: string,
    deviceName?: string
) => {
    try {
        const user = await repository.findUserByEmail(email);

        if (!user) {
            throw new Error("Unable to login");
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            throw new Error("Unable to login");
        }

        const session = await sessionRepository.createSession(
            user._id.toString()
        );
        const userId = user._id.toString();
        const sessionId = session._id.toString();
        const accessToken = generateAccessToken(
            userId,
            sessionId
        );
        const {
            refreshToken,
            jti
        } = generateRefreshToken(
            userId,
            sessionId
        );
        // Never store the raw refresh token
        session.refreshTokenHash = await bcrypt.hash(
            refreshToken,
            10
        );

        session.refreshTokenId = jti;
        await session.save();
        const userObject = user.toObject();
        const {
            password: _password,
            ...userWithoutPassword
        } = userObject;

        return {
            user: userWithoutPassword,
            accessToken,
            refreshToken
        };

    }
    catch (error) {
        console.error("Error creating session:", error);

        throw new Error("Unable to login");
    }
};