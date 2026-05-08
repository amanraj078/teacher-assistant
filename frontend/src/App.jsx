import { Routes, Route, Navigate } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";

import DashboardPage from "./pages/DashboardPage";
import StudentsPage from "./pages/StudentPage";
import AssignmentsPage from "./pages/AssignmentPage";
import GradebookPage from "./pages/GradebookPage";
import SettingsPage from "./pages/SettingsPage";

// import CommandMenu from "./components/shared/CommandMenu";

function App() {
    return (
        <Routes>
            <Route element={<AppLayout />}>
                <Route path="/" element={<Navigate to="/dashboard" />} />

                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/students" element={<StudentsPage />} />
                <Route path="/assignments" element={<AssignmentsPage />} />
                <Route path="/gradebook" element={<GradebookPage />} />
                <Route path="/settings" element={<SettingsPage />} />
            </Route>
        </Routes>
    );
}

export default App;
