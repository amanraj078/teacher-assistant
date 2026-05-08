import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    // seed students (skip duplicates so re-running is safe)
    await prisma.student.createMany({
        data: [
            {
                name: "Sophia Carter",
                email: "sophia@example.com",
                Grade: "A",
                attendance: true,
            },
            {
                name: "Liam Johnson",
                email: "liam@example.com",
                Grade: "B+",
                attendance: false,
            },
            {
                name: "Emma Wilson",
                email: "emma@example.com",
                Grade: "A-",
                attendance: true,
            },
        ],
        skipDuplicates: true,
    });

    // ...existing code...
    await prisma.assignment.createMany({
        data: [
            {
                title: "Math Homework",
                dueDate: new Date("2026-05-12"),
                status: "Published",
            },

            {
                title: "Science Quiz",
                dueDate: new Date("2026-05-15"),
                status: "Draft",
            },
        ],
        skipDuplicates: true,
    });

    // seed grades for the students (safe to re-run)
    const studentGrades = [
        { email: "sophia@example.com", math: 92, science: 88, history: 95 },
        { email: "liam@example.com", math: 76, science: 81, history: 73 },
        { email: "emma@example.com", math: 98, science: 91, history: 96 },
    ];

    for (const sg of studentGrades) {
        const student = await prisma.student.findUnique({
            where: { email: sg.email },
        });

        if (!student) continue;

        // avoid creating duplicate grade rows for the same student
        const existing = await prisma.grade.findFirst({
            where: { studentId: student.id },
        });

        if (existing) continue;

        await prisma.grade.create({
            data: {
                studentId: student.id,
                math: sg.math,
                science: sg.science,
                history: sg.history,
            },
        });
    }

    console.log("Seeded database");
}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    });
