import express from "express";

import { getGrades, updateGrade } from "../controllers/grades.controller.js";

const router = express.Router();

router.get("/", getGrades);

// Add: update single grade
router.patch("/:id", updateGrade);

export default router;
