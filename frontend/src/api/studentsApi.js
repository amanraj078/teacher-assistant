import { api } from "../lib/api";

export async function getStudents() {
    try {
        const res = await api.get("/students");

        // debug: log raw response shape/length
        console.debug("getStudents: raw response", res && res.data);

        if (!Array.isArray(res.data)) {
            // unexpected shape
            throw new Error("Invalid students response");
        }

        // normalize server shape to local expected keys
        return res.data.map((s) => ({
            id: s.id,
            name: s.name,
            grade: s.Grade ?? s.grade ?? "",
            attendance: Boolean(s.attendance),
            email: s.email ?? "",
        }));
    } catch (err) {
        // surface the error to react-query / caller
        console.error("Failed to fetch students:", err);
        throw err;
    }
}

export async function toggleAttendanceApi(id) {
    try {
        const res = await api.patch(`/students/${id}/attendance`);
        return res.data;
    } catch (err) {
        console.error("toggleAttendanceApi error:", err);
        throw err;
    }
}
