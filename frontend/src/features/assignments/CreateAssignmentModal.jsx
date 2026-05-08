import { useState } from "react";
import toast from "react-hot-toast";

import Modal from "../../components/ui/Modal";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

import { useCreateAssignment } from "./useAssignments";

function CreateAssignmentModal({ open, onClose }) {
    const [title, setTitle] = useState("");

    const [dueDate, setDueDate] = useState("");

    const mutation = useCreateAssignment();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title || !dueDate) return;

        mutation.mutate({
            title,
            dueDate,
            status: "Draft",
        });
        toast.success("Assignment created successfully");

        setTitle("");
        setDueDate("");

        onClose();
    };

    return (
        <Modal open={open} onClose={onClose} title="Create Assignment">
            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    label="Assignment Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter title"
                />

                <Input
                    label="Due Date"
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />

                <Button className="w-full" loading={mutation.isPending}>
                    Create Assignment
                </Button>
            </form>
        </Modal>
    );
}

export default CreateAssignmentModal;
