// models/session.model.ts

import mongoose from "mongoose";
import { ISession } from "../interfaces/ISession.js";

const SessionSchema = new mongoose.Schema<ISession>(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        refreshTokenHash: {
            type: String,
            required: true
        },

        refreshTokenId: {
        type: String,
        required: true
        },

        deviceName: {
            type: String
        },

        revoked: {
            type: Boolean,
            default: false
        },

        expiresAt: {
            type: Date,
            required: true
        }
    },
    {
        timestamps: true
    }
);

export default mongoose.model<ISession>(
    "Session",
    SessionSchema
);