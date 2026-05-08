import { prisma } from "../lib/prisma.js";

export async function getGrades(req, res) {
    try {
        const grades = await prisma.grade.findMany({
            include: {
                student: true,
            },
        });

        res.json(grades);
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch grades",
        });
    }
}

// Add: update a single grade record (math/science/history)
export async function updateGrade(req, res) {
    try {
        const id = Number(req.params.id);
        const { math, science, history } = req.body;

        const updated = await prisma.grade.update({
            where: { id },
            data: {
                math,
                science,
                history,
            },
        });

        res.json(updated);
    } catch (error) {
        res.status(500).json({
            error: "Failed to update grade",
        });
    }
}
