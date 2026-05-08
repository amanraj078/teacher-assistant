import { useDispatch } from "react-redux";

import { updateGrade } from "./gradebookSlice";

function GradeCell({ studentId, subject, value }) {
    const dispatch = useDispatch();

    return (
        <input
            type="number"
            value={value}
            onChange={(e) =>
                dispatch(
                    updateGrade({
                        studentId,
                        subject,
                        value: e.target.value,
                    }),
                )
            }
            className="w-20 rounded-lg border border-transparent bg-zinc-900 px-3 py-2 text-center outline-none transition focus:border-violet-500"
        />
    );
}

export default GradeCell;
