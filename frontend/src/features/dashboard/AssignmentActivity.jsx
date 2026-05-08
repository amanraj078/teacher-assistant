import Card from "../../components/ui/Card";
import { useSelector } from "react-redux";
import { selectStudents } from "../../features/students/studentsSelectors";

function AssignmentActivity({ assignments }) {
    // get current students from store (fallback count)
    const students = useSelector(selectStudents);

    return (
        <Card
            title="Assignment Activity"
            subtitle="Latest classroom submissions"
        >
            <div className="space-y-4">
                {assignments.map((assignment) => {
                    // prefer an explicit submissions value, otherwise fall back to number of students
                    const submissionsCount =
                        typeof assignment.submissions === "number"
                            ? assignment.submissions
                            : students.length;

                    return (
                        <div
                            key={assignment.title}
                            className="flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-950 p-4"
                        >
                            <div>
                                <p className="font-medium">
                                    {assignment.title}
                                </p>

                                <p className="mt-1 text-sm text-zinc-400">
                                    Recent submissions
                                </p>
                            </div>

                            <div className="text-right">
                                <p className="text-xl font-semibold">
                                    {submissionsCount}
                                </p>

                                <p className="text-sm text-zinc-400">
                                    Students
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
}

export default AssignmentActivity;
