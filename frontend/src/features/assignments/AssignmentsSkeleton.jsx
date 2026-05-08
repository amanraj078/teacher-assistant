import Skeleton from "../../components/ui/Skeleton";

function AssignmentsSkeleton() {
    return (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-40" />
            ))}
        </div>
    );
}

export default AssignmentsSkeleton;
