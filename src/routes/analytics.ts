import express from "express";
import { getNotesPerCategory, getPostsPerMonth } from "../controllers/analyticsController.js";

const router = express.Router();

router.get("/notes-per-category", getNotesPerCategory);
router.get("/posts-per-month", getPostsPerMonth);

export default router;