import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import studentRoutes from "./routes/students.routes.js";
import assignmentRoutes from "./routes/assignments.routes.js";
import gradeRoutes from "./routes/grades.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/students", studentRoutes);

app.use("/assignments", assignmentRoutes);

app.use("/grades", gradeRoutes);

app.use("/dashboard", dashboardRoutes);

app.get("/health", (req, res) => {
    res.json({
        status: "OK",
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
