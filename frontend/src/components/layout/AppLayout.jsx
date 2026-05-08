import { Outlet } from "react-router-dom";
import { useState } from "react";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function AppLayout() {
    // new: mobile sidebar state
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen bg-zinc-950 text-zinc-100">
            {/* Sidebar: large screens always visible, mobile controlled via props */}
            <Sidebar
                mobileOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex flex-1 flex-col overflow-hidden">
                {/* Navbar receives toggle for mobile sidebar */}
                <Navbar onToggleSidebar={() => setSidebarOpen((s) => !s)} />

                <main className="flex-1 overflow-y-auto p-4 md:p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AppLayout;
