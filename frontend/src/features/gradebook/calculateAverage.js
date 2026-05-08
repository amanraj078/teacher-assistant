export function calculateAverage(student) {
    const subjects = [student.math, student.science, student.history];

    const total = subjects.reduce((sum, value) => sum + value, 0);

    return (total / subjects.length).toFixed(1);
}
