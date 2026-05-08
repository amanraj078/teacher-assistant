import Drawer from "../../components/ui/Drawer";

function StudentDrawer({ open, onClose, student }) {
    if (!student) return null;

    return (
        <Drawer open={open} onClose={onClose} title={student.name}>
            <div className="space-y-6">
                <div>
                    <p className="text-sm text-zinc-400">Email</p>

                    <p className="mt-1">{student.email}</p>
                </div>

                <div>
                    <p className="text-sm text-zinc-400">Grade</p>

                    <p className="mt-1">{student.grade}</p>
                </div>

                <div>
                    <p className="text-sm text-zinc-400">Attendance</p>

                    <p className="mt-1">
                        {student.attendance ? "Present" : "Absent"}
                    </p>
                </div>
            </div>
        </Drawer>
    );
}

export default StudentDrawer;
