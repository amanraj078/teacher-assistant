import { api } from "../lib/api";

export async function getAssignments() {
    const response = await api.get("/assignments");

    return response.data;
}

export async function createAssignment(newAssignment) {
    const response = await api.post("/assignments", newAssignment);

    return response.data;
}
