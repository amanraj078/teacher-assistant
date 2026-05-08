import { NavLink } from "react-router-dom";
import { X } from "lucide-react";

import {
    LayoutDashboard,
    Users,
    BookOpen,
    GraduationCap,
    Settings,
} from "lucide-react";

const navItems = [
    {
        label: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "Students",
        path: "/students",
        icon: Users,
    },
    {
        label: "Assignments",
        path: "/assignments",
        icon: BookOpen,
    },
    {
        label: "Gradebook",
        path: "/gradebook",
        icon: GraduationCap,
    },
    {
        label: "Settings",
        path: "/settings",
        icon: Settings,
    },
];

function Sidebar({ mobileOpen = false, onClose = () => {} }) {
    return (
        <>
            {/* static sidebar for large screens */}
            <aside className="hidden w-64 flex-col border-r border-zinc-800 bg-zinc-900 lg:flex">
                <div className="border-b border-zinc-800 p-6">
                    <h1 className="text-xl font-semibold tracking-tight">
                        TeacherOS
                    </h1>
                    <p className="mt-1 text-sm text-zinc-400">
                        Classroom workspace
                    </p>
                </div>

                <nav className="flex-1 space-y-2 p-4">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                                        isActive
                                            ? "bg-violet-500/15 text-violet-400"
                                            : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
                                    }`
                                }
                            >
                                <Icon size={18} />
                                {item.label}
                            </NavLink>
                        );
                    })}
                </nav>

                <div className="border-t border-zinc-800 p-4">
                    <div className="flex items-center gap-3 rounded-xl bg-zinc-800 p-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500 font-semibold">
                            A
                        </div>

                        <div>
                            <p className="text-sm font-medium">Aman</p>
                            <p className="text-xs text-zinc-400">
                                Teacher Account
                            </p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* mobile off-canvas sidebar */}
            {mobileOpen && (
                <div className="lg:hidden">
                    <div
                        className="fixed inset-0 z-40 bg-black/60"
                        onClick={onClose}
                    />
                    <aside className="fixed left-0 top-0 z-50 h-full w-full max-w-xs transform overflow-y-auto border-r border-zinc-800 bg-zinc-900 p-4 transition duration-200">
                        <div className="flex items-center justify-between pb-4">
                            <div>
                                <h2 className="text-lg font-semibold">
                                    TeacherOS
                                </h2>
                                <p className="text-xs text-zinc-400">
                                    Classroom workspace
                                </p>
                            </div>
                            <button
                                onClick={onClose}
                                className="rounded p-2 text-zinc-400 hover:text-white"
                                aria-label="Close sidebar"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <nav className="space-y-2">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        onClick={onClose}
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all ${
                                                isActive
                                                    ? "bg-violet-500/15 text-violet-400"
                                                    : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
                                            }`
                                        }
                                    >
                                        <Icon size={16} />
                                        {item.label}
                                    </NavLink>
                                );
                            })}
                        </nav>
                    </aside>
                </div>
            )}
        </>
    );
}

export default Sidebar;
