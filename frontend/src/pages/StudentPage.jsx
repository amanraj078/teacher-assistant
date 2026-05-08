import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useQuery } from "@tanstack/react-query";

import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";

import PageHeader from "../components/shared/PageHeader";
import PageContainer from "../components/shared/PageContainer";

import StudentTable from "../features/students/StudentTable";
import StudentFilters from "../features/students/StudentFilters";
import StudentDrawer from "../features/students/StudentDrawer";

import { selectStudents } from "../features/students/studentsSelectors";
import { setStudents } from "../features/students/studentsSlice";

import { getStudents } from "../api/studentsApi";

function StudentsPage() {
    const dispatch = useDispatch();

    const students = useSelector(selectStudents);

    const [selectedStudent, setSelectedStudent] = useState(null);

    const [searchParams, setSearchParams] = useSearchParams();

    // fetch students from backend and populate redux store
    const { data, isLoading, isError, error, refetch } = useQuery({
        queryKey: ["students"],
        queryFn: getStudents,
        onSuccess: (data) => {
            dispatch(setStudents(data));
        },
        refetchOnWindowFocus: false,
    });

    // debug logs to inspect state
    useEffect(() => {
        console.debug(
            "StudentsPage: redux students (selectStudents)",
            students,
        );
    }, [students]);

    useEffect(() => {
        console.debug("StudentsPage: query data", data);
    }, [data]);

    // prefer Redux students (filters applied) but fall back to query data if Redux empty
    const displayedStudents =
        Array.isArray(students) && students.length > 0
            ? students
            : Array.isArray(data)
              ? data
              : [];

    return (
        <PageContainer>
            <PageHeader
                title="Students"
                description="Manage student roster, attendance, and performance."
            />

            <Card>
                <div className="space-y-6">
                    <StudentFilters />

                    {/* error */}
                    {isError ? (
                        <div className="p-6 text-center text-sm text-red-400">
                            <p>Failed to load students.</p>
                            {error?.message && (
                                <p className="mt-2 text-xs text-zinc-400">
                                    {error.message}
                                </p>
                            )}
                            <div className="mt-4">
                                <button
                                    className="rounded-xl bg-violet-500 px-4 py-2 text-sm text-white"
                                    onClick={() => refetch()}
                                >
                                    Retry
                                </button>
                            </div>
                        </div>
                    ) : isLoading ? (
                        <div className="p-6 text-center text-sm text-zinc-400">
                            Loading students...
                        </div>
                    ) : displayedStudents.length === 0 ? (
                        <EmptyState
                            title="No students found"
                            description="There are no students in the roster yet. Ensure your backend is seeded and reachable."
                            actionLabel="Reload"
                            onAction={() => refetch()}
                        />
                    ) : (
                        <StudentTable
                            students={displayedStudents}
                            onSelectStudent={setSelectedStudent}
                        />
                    )}
                </div>
            </Card>

            <StudentDrawer
                open={!!selectedStudent}
                student={selectedStudent}
                onClose={() => setSelectedStudent(null)}
            />
        </PageContainer>
    );
}

export default StudentsPage;
