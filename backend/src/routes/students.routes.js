import express from "express";

import {
    getStudents,
    toggleAttendance,
} from "../controllers/students.controller.js";

const router = express.Router();

router.get("/", getStudents);
router.patch("/:id/attendance", toggleAttendance);

export default router;
