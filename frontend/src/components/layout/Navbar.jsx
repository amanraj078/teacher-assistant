import { Bell, Search, Moon, Menu } from "lucide-react";

function Navbar({ onToggleSidebar = () => {} }) {
    return (
        <header className="flex h-16 items-center justify-between border-b border-zinc-800 bg-zinc-950 px-4 md:px-6">
            <div className="flex items-center gap-3">
                {/* mobile menu button */}
                <button
                    className="mr-1 rounded-xl border border-zinc-800 bg-zinc-900 p-2 text-zinc-300 transition hover:text-white lg:hidden"
                    onClick={onToggleSidebar}
                    aria-label="Open sidebar"
                >
                    <Menu size={16} />
                </button>

                <div className="flex flex-1 min-w-0 items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2">
                    <Search size={16} className="text-zinc-500 shrink-0" />

                    {/* allow input to shrink/wrap on small screens */}
                    <input
                        type="text"
                        placeholder="Search..."
                        className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-zinc-500"
                    />

                    <div className="hidden shrink-0 rounded bg-zinc-800 px-2 py-1 text-xs text-zinc-400 md:block">
                        Search
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button className="rounded-xl border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 transition hover:text-white">
                    <Moon size={18} />
                </button>

                <button className="rounded-xl border border-zinc-800 bg-zinc-900 p-2 text-zinc-400 transition hover:text-white">
                    <Bell size={18} />
                </button>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-500 font-semibold">
                    A
                </div>
            </div>
        </header>
    );
}

export default Navbar;
