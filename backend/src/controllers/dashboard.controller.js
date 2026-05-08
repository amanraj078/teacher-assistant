import { prisma } from "../lib/prisma.js";

export async function getDashboardStats(req, res) {
    try {
        const students = await prisma.student.findMany();

        const assignments = await prisma.assignment.findMany();

        const grades = await prisma.grade.findMany();

        const totalStudents = students.length;

        const pendingAssignments = assignments.filter(
            (a) => a.status === "Draft",
        ).length;

        const attendanceRate =
            students.length === 0
                ? 0
                : Math.round(
                      (students.filter((s) => s.attendance).length /
                          students.length) *
                          100,
                  );

        let averageGrades = 0;

        if (grades.length > 0) {
            const total = grades.reduce((sum, grade) => {
                return sum + grade.math + grade.science + grade.history;
            }, 0);

            averageGrades = Math.round(total / (grades.length * 3));
        }

        const hoursSaved = (
            totalStudents * 0.8 +
            assignments.length * 0.5
        ).toFixed(1);

        res.json({
            totalStudents,
            pendingAssignments,
            attendanceRate,
            averageGrades,
            hoursSaved,
        });
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch dashboard stats",
        });
    }
}
