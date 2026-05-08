import { useDispatch } from "react-redux";

import Table from "../../components/ui/Table";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";

import { toggleAttendance } from "./studentsSlice";

import { toggleAttendanceApi } from "../../api/studentsApi";

function StudentTable({ students, onSelectStudent }) {
    const dispatch = useDispatch();

    const columns = [
        {
            key: "name",
            title: "Student",
        },

        {
            key: "grade",
            title: "Grade",
        },

        {
            key: "attendance",
            title: "Attendance",
        },

        {
            key: "status",
            title: "Status",
        },

        {
            key: "actions",
            title: "Actions",
        },
    ];

    const data = students.map((student) => ({
        ...student,

        attendance: student.attendance ? "Present" : "Absent",

        status: student.attendance ? (
            <Badge variant="success">Active</Badge>
        ) : (
            <Badge variant="danger">Missing</Badge>
        ),

        actions: (
            <div className="flex gap-2">
                <Button
                    variant="ghost"
                    onClick={() => onSelectStudent(student)}
                >
                    View
                </Button>

                <Button
                    variant="secondary"
                    onClick={async () => {
                        // optimistic update
                        dispatch(toggleAttendance(student.id));

                        try {
                            await toggleAttendanceApi(student.id);
                        } catch (err) {
                            // revert on error
                            dispatch(toggleAttendance(student.id));
                            console.error("Failed to persist attendance:", err);
                        }
                    }}
                >
                    Toggle
                </Button>
            </div>
        ),
    }));

    return <Table columns={columns} data={data} />;
}

export default StudentTable;
