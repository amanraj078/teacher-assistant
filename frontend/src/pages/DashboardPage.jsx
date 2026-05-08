import { useEffect, useState } from "react";

import Button from "../components/ui/Button";

import PageHeader from "../components/shared/PageHeader";
import PageContainer from "../components/shared/PageContainer";

import DashboardSkeleton from "../features/dashboard/DashboardSkeleton";
import StatCard from "../features/dashboard/StatCard";
import AttendanceChart from "../features/dashboard/AttendanceChart";
import AssignmentActivity from "../features/dashboard/AssignmentActivity";
import CreateAssignmentModal from "../features/assignments/CreateAssignmentModal";

import { useDashboard } from "../features/dashboard/useDashboard";
import { useAssignments } from "../features/assignments/useAssignments";

import { attendanceData, assignmentActivity } from "../mock/dashboardData";

function DashboardPage() {
    const [loading, setLoading] = useState(true);
    const [open, setOpen] = useState(false);

    const { data, isLoading } = useDashboard();

    const { data: assignmentsData, isLoading: assignmentsLoading } =
        useAssignments();

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1200);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <PageContainer>
                <DashboardSkeleton />
            </PageContainer>
        );
    }

    // build stats from backend data (fallback to a neutral placeholder if missing)
    const statsFromData = [
        {
            title: "Total Students",
            value: data?.totalStudents ?? "—",
            change: "0%",
        },
        {
            title: "Pending Assignments",
            value: data?.pendingAssignments ?? "—",
            change: "0%",
        },
        {
            title: "Attendance Rate",
            value: data?.attendanceRate ?? "—",
            change: "0%",
        },
        {
            title: "Average Grade",
            value: data?.averageGrades ?? "—",
            change: "0%",
        },
    ];

    // prefer backend assignments, fall back to mock assignmentActivity
    const assignmentsToShow =
        Array.isArray(assignmentsData) && assignmentsData.length > 0
            ? assignmentsData
            : assignmentActivity;

    // debug: inspect assignments returned by backend in browser console
    // (open devtools -> Console)
    console.debug("DashboardPage: assignmentsData", assignmentsData);

    return (
        <PageContainer>
            <PageHeader
                title="Dashboard"
                description="Overview of your classroom operations."
                actions={
                    <Button onClick={() => setOpen(true)}>
                        Create Assignment
                    </Button>
                }
            />

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {statsFromData.map((stat) => (
                    <StatCard
                        key={stat.title}
                        title={stat.title}
                        value={stat.value}
                        change={stat.change}
                    />
                ))}
            </div>

            <div className="grid gap-6 xl:grid-cols-3">
                <div className="xl:col-span-2">
                    <AttendanceChart data={attendanceData} />
                </div>

                {/* pass backend assignments (or mock fallback) */}
                <AssignmentActivity assignments={assignmentsToShow} />
            </div>

            <CreateAssignmentModal open={open} onClose={() => setOpen(false)} />
        </PageContainer>
    );
}

export default DashboardPage;
