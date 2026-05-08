import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    // start empty — will be populated from backend
    grades: [],

    unsaved: false,

    saving: false,
};

const gradebookSlice = createSlice({
    name: "gradebook",

    initialState,

    reducers: {
        updateGrade: (state, action) => {
            const { studentId, subject, value } = action.payload;

            const student = state.grades.find((s) => s.id === studentId);

            if (!student) return;

            student[subject] = Number(value);

            state.unsaved = true;
        },

        // new: replace grades with server data
        setGrades: (state, action) => {
            state.grades = action.payload || [];
            state.unsaved = false;
        },

        startSaving: (state) => {
            state.saving = true;
        },

        finishSaving: (state) => {
            state.saving = false;

            state.unsaved = false;
        },
    },
});

export const { updateGrade, setGrades, startSaving, finishSaving } =
    gradebookSlice.actions;

export default gradebookSlice.reducer;
