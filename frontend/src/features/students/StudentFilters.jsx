import { useDispatch, useSelector } from "react-redux";

import Input from "../../components/ui/Input";

import { setSearch, setAttendanceFilter, setSortBy } from "./studentsSlice";

import { selectFilters } from "./studentsSelectors";

function StudentFilters() {
    const dispatch = useDispatch();

    const filters = useSelector(selectFilters);

    return (
        <div className="flex flex-col gap-4 lg:flex-row">
            <div className="flex-1">
                <Input
                    placeholder="Search students..."
                    value={filters.search}
                    onChange={(e) => dispatch(setSearch(e.target.value))}
                />
            </div>

            <select
                value={filters.attendance}
                onChange={(e) => dispatch(setAttendanceFilter(e.target.value))}
                className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm outline-none"
            >
                <option value="all">All Students</option>

                <option value="present">Present</option>

                <option value="absent">Absent</option>
            </select>

            <select
                value={filters.sortBy}
                onChange={(e) => dispatch(setSortBy(e.target.value))}
                className="rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm outline-none"
            >
                <option value="name">Sort by Name</option>

                <option value="grade">Sort by Grade</option>
            </select>
        </div>
    );
}

export default StudentFilters;
