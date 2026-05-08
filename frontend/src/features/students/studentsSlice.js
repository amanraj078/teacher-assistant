import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    byId: {},

    allIds: [],

    filters: {
        search: "",
        attendance: "all",
        sortBy: "name",
    },
};

const studentsSlice = createSlice({
    name: "students",

    initialState,

    reducers: {
        toggleAttendance: (state, action) => {
            const id = action.payload;

            state.byId[id].attendance = !state.byId[id].attendance;
        },

        setSearch: (state, action) => {
            state.filters.search = action.payload;
        },

        setAttendanceFilter: (state, action) => {
            state.filters.attendance = action.payload;
        },

        setSortBy: (state, action) => {
            state.filters.sortBy = action.payload;
        },

        setStudents: (state, action) => {
            const arr = action.payload || [];
            state.byId = {};
            state.allIds = [];
            arr.forEach((s) => {
                state.byId[s.id] = s;
                state.allIds.push(s.id);
            });
        },
    },
});

export const {
    toggleAttendance,
    setSearch,
    setAttendanceFilter,
    setSortBy,
    setStudents,
} = studentsSlice.actions;

export default studentsSlice.reducer;
