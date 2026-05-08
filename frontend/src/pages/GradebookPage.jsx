import Card from "../components/ui/Card";

import PageHeader from "../components/shared/PageHeader";
import PageContainer from "../components/shared/PageContainer";

import GradebookTable from "../features/gradebook/GradebookTable";
import SaveIndicator from "../features/gradebook/SaveIndicator";

import { useAutosave } from "../features/gradebook/useAutosave";

import { useQuery } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { getGrades } from "../api/gradebookApi";
import { setGrades } from "../features/gradebook/gradebookSlice";

function GradebookPage() {
    useAutosave();

    const dispatch = useDispatch();

    // read gradebook from redux (may be empty if dispatch not yet applied)
    const storeGrades = useSelector((state) => state.gradebook.grades);

    const { data, isLoading, isError, error, refetch } = useQuery({
        queryKey: ["gradebook"],
        queryFn: getGrades,
        onSuccess: (data) => {
            dispatch(setGrades(data));
        },
        refetchOnWindowFocus: false,
    });

    // debug: surface what the query returned and what Redux has
    // (open browser console to inspect)
    console.debug("GradebookPage: query data", data);
    console.debug("GradebookPage: redux grades", storeGrades);

    // prefer storeGrades (so edits remain), but fall back to query data if empty
    const displayedGrades =
        Array.isArray(storeGrades) && storeGrades.length > 0
            ? storeGrades
            : Array.isArray(data)
              ? data
              : [];

    return (
        <PageContainer>
            <PageHeader
                title="Gradebook"
                description="Manage and update classroom grades."
                actions={<SaveIndicator />}
            />

            <Card>
                {/* show loading state while fetching */}
                {isLoading ? (
                    <div className="p-6 text-center text-sm text-zinc-400">
                        Loading grades...
                    </div>
                ) : isError ? (
                    <div className="p-6 text-center text-sm text-red-400">
                        <p>Failed to load gradebook.</p>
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
                ) : (
                    // pass displayedGrades as a prop so the table can render even
                    // if Redux hasn't been updated yet
                    <GradebookTable grades={displayedGrades} />
                )}
            </Card>
        </PageContainer>
    );
}

export default GradebookPage;
