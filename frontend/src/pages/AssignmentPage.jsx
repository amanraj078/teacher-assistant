import { useState } from "react";

import Button from "../components/ui/Button";

import PageHeader from "../components/shared/PageHeader";
import PageContainer from "../components/shared/PageContainer";

import AssignmentCard from "../features/assignments/AssignmentCard";
import CreateAssignmentModal from "../features/assignments/CreateAssignmentModal";
import AssignmentsSkeleton from "../features/assignments/AssignmentsSkeleton";

import { useAssignments } from "../features/assignments/useAssignments";
import EmptyState from "../components/ui/EmptyState";

function AssignmentsPage() {
    const [open, setOpen] = useState(false);

    const { data: assignments, isLoading } = useAssignments();

    return (
        <PageContainer>
            <PageHeader
                title="Assignments"
                description="Manage classroom assignments and due dates."
                actions={
                    <Button onClick={() => setOpen(true)}>
                        Create Assignment
                    </Button>
                }
            />

            {isLoading ? (
                <AssignmentsSkeleton />
            ) : assignments?.length === 0 ? (
                <EmptyState
                    title="No assignments yet"
                    description="Create your first assignment to start organizing classroom work."
                    actionLabel="Create Assignment"
                    onAction={() => setOpen(true)}
                />
            ) : (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {assignments?.map((assignment) => (
                        <AssignmentCard
                            key={assignment.id}
                            assignment={assignment}
                        />
                    ))}
                </div>
            )}

            <CreateAssignmentModal open={open} onClose={() => setOpen(false)} />
        </PageContainer>
    );
}

export default AssignmentsPage;
