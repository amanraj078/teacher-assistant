import { api } from "../lib/api";

export async function getGrades() {
    try {
        const res = await api.get("/grades");

        // debug: log raw response for inspection
        console.debug("getGrades: raw response", res && res.data);

        if (!Array.isArray(res.data)) {
            throw new Error("Invalid grades response");
        }

        // normalize server shape to frontend expected shape
        return res.data.map((g) => ({
            id: g.id,
            student: g.student?.name ?? g.student ?? "",
            math: typeof g.math === "number" ? g.math : Number(g.math) || 0,
            science:
                typeof g.science === "number"
                    ? g.science
                    : Number(g.science) || 0,
            history:
                typeof g.history === "number"
                    ? g.history
                    : Number(g.history) || 0,
        }));
    } catch (err) {
        console.error("Failed to fetch grades:", err);
        throw err;
    }
}

export async function updateGradeApi(gradeId, fields) {
    try {
        const res = await api.patch(`/grades/${gradeId}`, fields);
        console.debug("updateGradeApi: response", res && res.data);
        return res.data;
    } catch (err) {
        console.error("Failed to update grade:", err);
        throw err;
    }
}
