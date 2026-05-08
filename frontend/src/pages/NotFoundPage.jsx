import { Link } from "react-router-dom";

function NotFoundPage() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-center">
            <h1 className="text-6xl font-bold">404</h1>

            <p className="mt-4 text-zinc-400">
                The page you are looking for does not exist.
            </p>

            <Link
                to="/dashboard"
                className="mt-6 rounded-xl bg-violet-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-violet-400"
            >
                Return Dashboard
            </Link>
        </div>
    );
}

export default NotFoundPage;
