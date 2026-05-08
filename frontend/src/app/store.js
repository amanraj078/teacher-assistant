import { configureStore } from "@reduxjs/toolkit";

import studentsReducer from "../features/students/studentsSlice";
import gradebookReducer from "../features/gradebook/gradebookSlice";

export const store = configureStore({
    reducer: {
        students: studentsReducer,
        gradebook: gradebookReducer,
    },
});
