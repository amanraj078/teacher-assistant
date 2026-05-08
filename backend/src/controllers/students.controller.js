import { prisma } from "../lib/prisma.js";

export async function getStudents(req, res) {
    try {
        const students = await prisma.student.findMany();

        res.json(students);
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch students",
        });
    }
}

export async function toggleAttendance(req, res) {
    try {
        const id = Number(req.params.id);

        const student = await prisma.student.findUnique({
            where: { id },
        });

        const updated = await prisma.student.update({
            where: { id },

            data: {
                attendance: !student.attendance,
            },
        });

        res.json(updated);
    } catch (error) {
        res.status(500).json({
            error: "Failed to update attendance",
        });
    }
}
