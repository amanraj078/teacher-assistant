import { createSelector } from "@reduxjs/toolkit";

export const selectStudentsState = (state) => state.students;

export const selectStudents = createSelector(
    [selectStudentsState],
    (studentsState) => {
        const students = studentsState.allIds.map(
            (id) => studentsState.byId[id],
        );

        const { search, attendance, sortBy } = studentsState.filters;

        let filtered = students.filter((student) =>
            student.name.toLowerCase().includes(search.toLowerCase()),
        );

        if (attendance !== "all") {
            filtered = filtered.filter((student) =>
                attendance === "present"
                    ? student.attendance
                    : !student.attendance,
            );
        }

        filtered.sort((a, b) => {
            if (sortBy === "grade") {
                return a.grade.localeCompare(b.grade);
            }

            return a.name.localeCompare(b.name);
        });

        return filtered;
    },
);

export const selectFilters = (state) => state.students.filters;
