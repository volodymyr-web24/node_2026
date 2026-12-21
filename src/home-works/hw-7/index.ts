import express, { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";

import { ApiError } from "../../errors/api.errors.js";
import { apiRouter } from "../../routers/api.router.js";
import { configs } from "../../configs/config.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(apiRouter);

process.on("uncaughtException", (err) => {
    console.error("uncaughtException", err);
    process.exit(1);
});

app.use((err: ApiError, req: Request, res: Response, next: NextFunction) => {
    const status = err.status || 500;
    const message = err.message ?? "Something went wrong";
    res.status(status).json({ status, message });
});

const PORT = configs.PORT || 3000;

const start = async () => {
    try {
        await mongoose.connect(configs.MONGO_URL);
        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
};

start();
