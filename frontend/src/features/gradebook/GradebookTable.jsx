import { useSelector } from "react-redux";

import GradeCell from "./GradeCell";

import { calculateAverage } from "./calculateAverage";

function GradebookTable({ grades: propGrades }) {
    // fallback to redux if prop not provided
    const storeGrades = useSelector((state) => state.gradebook.grades);
    const grades = Array.isArray(propGrades) ? propGrades : storeGrades || [];

    return (
        <div className="overflow-x-auto rounded-2xl border border-zinc-800">
            <table className="w-full border-collapse min-w-max">
                <thead className="bg-zinc-900">
                    <tr>
                        <th className="px-3 py-3 text-left text-sm font-medium text-zinc-400 sm:px-6 sm:py-4">
                            Student
                        </th>

                        <th className="px-3 py-3 text-left text-sm font-medium text-zinc-400 sm:px-6 sm:py-4">
                            Math
                        </th>

                        <th className="px-3 py-3 text-left text-sm font-medium text-zinc-400 sm:px-6 sm:py-4">
                            Science
                        </th>

                        <th className="px-3 py-3 text-left text-sm font-medium text-zinc-400 sm:px-6 sm:py-4">
                            History
                        </th>

                        <th className="px-3 py-3 text-left text-sm font-medium text-zinc-400 sm:px-6 sm:py-4">
                            Average
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {grades.map((student) => (
                        <tr
                            key={student.id}
                            className="border-t border-zinc-800 transition hover:bg-zinc-900/50"
                        >
                            <td className="px-3 py-3 font-medium sm:px-6 sm:py-4">
                                {student.student}
                            </td>

                            <td className="px-3 py-3 sm:px-6 sm:py-4">
                                <GradeCell
                                    studentId={student.id}
                                    subject="math"
                                    value={student.math}
                                />
                            </td>

                            <td className="px-3 py-3 sm:px-6 sm:py-4">
                                <GradeCell
                                    studentId={student.id}
                                    subject="science"
                                    value={student.science}
                                />
                            </td>

                            <td className="px-3 py-3 sm:px-6 sm:py-4">
                                <GradeCell
                                    studentId={student.id}
                                    subject="history"
                                    value={student.history}
                                />
                            </td>

                            <td className="px-3 py-3 font-semibold sm:px-6 sm:py-4">
                                {calculateAverage(student)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default GradebookTable;
