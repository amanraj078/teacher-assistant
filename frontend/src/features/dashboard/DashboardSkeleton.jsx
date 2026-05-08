import Skeleton from "../../components/ui/Skeleton";

function DashboardSkeleton() {
    return (
        <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-32" />
                ))}
            </div>

            <Skeleton className="h-80" />

            <Skeleton className="h-64" />
        </div>
    );
}

export default DashboardSkeleton;
