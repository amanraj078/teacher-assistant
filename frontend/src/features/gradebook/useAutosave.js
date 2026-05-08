import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { startSaving, finishSaving } from "./gradebookSlice";

import { updateGradeApi } from "../../api/gradebookApi";

export function useAutosave() {
    const dispatch = useDispatch();

    const unsaved = useSelector((state) => state.gradebook.unsaved);
    const grades = useSelector((state) => state.gradebook.grades);

    useEffect(() => {
        if (!unsaved) return;

        // debounce autosave so rapid edits are batched
        const timer = setTimeout(async () => {
            dispatch(startSaving());

            try {
                // persist each grade (server will update only provided fields)
                await Promise.all(
                    grades.map((g) =>
                        updateGradeApi(g.id, {
                            math: g.math,
                            science: g.science,
                            history: g.history,
                        }),
                    ),
                );

                dispatch(finishSaving());
            } catch (err) {
                console.error("Autosave failed:", err);
                // keep unsaved = true so another attempt can be made
                dispatch(finishSaving());
            }
        }, 1200);

        return () => clearTimeout(timer);
    }, [unsaved, grades, dispatch]);
}
