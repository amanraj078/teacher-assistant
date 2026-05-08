import { prisma } from "../lib/prisma.js";

export async function getAssignments(req, res) {
    try {
        const assignments = await prisma.assignment.findMany({
            orderBy: {
                createdAt: "desc",
            },
        });

        res.json(assignments);
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch assignments",
        });
    }
}

export async function createAssignment(req, res) {
    try {
        const { title, dueDate, status } = req.body;

        const assignment = await prisma.assignment.create({
            data: {
                title,
                dueDate: new Date(dueDate),
                status,
            },
        });

        res.status(201).json(assignment);
    } catch (error) {
        res.status(500).json({
            error: "Failed to create assignment",
        });
    }
}
