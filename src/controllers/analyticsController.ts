import { Request, Response } from "express";
import Note from "../models/Note.js";
import Post from "../models/Post.js";

export const getNotesPerCategory = async (req: Request, res: Response) => {
    try {
        const { userId, startDate, endDate } = req.query;

        let matchStage: any = {};
        if (userId) matchStage.userId = userId;
        if (startDate || endDate) {
            matchStage.createdAt = {};
            if (startDate) matchStage.createdAt.$gte = new Date(startDate as string);
            if (endDate) matchStage.createdAt.$lte = new Date(endDate as string);
        }

        const pipeline = [
            { $match: matchStage },
            {
                $group: {
                    _id: "$category",
                    count: { $sum: 1 }
                }
            },
            {
                $project: {
                    category: "$_id",
                    count: 1,
                    _id: 0
                }
            },
            { $sort: { count: -1 } }
        ];

        const result = await Note.aggregate(pipeline);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch notes per category" });
    }
};

export const getPostsPerMonth = async (req: Request, res: Response) => {
    try {
        const { userId, startDate, endDate } = req.query;

        let matchStage: any = {};
        if (userId) matchStage.userId = userId;
        if (startDate || endDate) {
            matchStage.createdAt = {};
            if (startDate) matchStage.createdAt.$gte = new Date(startDate as string);
            if (endDate) matchStage.createdAt.$lte = new Date(endDate as string);
        }

        const pipeline = [
            { $match: matchStage },
            {
                $group: {
                    _id: {
                        year: { $year: "$createdAt" },
                        month: { $month: "$createdAt" }
                    },
                    count: { $sum: 1 }
                }
            },
            {
                $project: {
                    year: "$_id.year",
                    month: "$_id.month",
                    count: 1,
                    _id: 0
                }
            },
            { $sort: { year: -1, month: -1 } }
        ];

        const result = await Post.aggregate(pipeline);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch posts per month" });
    }
};