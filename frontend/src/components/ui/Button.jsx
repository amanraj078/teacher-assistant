import clsx from "clsx";

function Button({
    children,
    variant = "primary",
    loading = false,
    disabled = false,
    className,
    ...props
}) {
    const variants = {
        primary: "bg-violet-500 hover:bg-violet-600 text-white",

        secondary:
            "bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700",

        ghost: "bg-transparent hover:bg-zinc-800 text-zinc-300",

        danger: "bg-red-500 hover:bg-red-600 text-white",
    };

    return (
        <button
            disabled={disabled || loading}
            className={clsx(
                "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200",
                "disabled:cursor-not-allowed disabled:opacity-50",
                variants[variant],
                className,
            )}
            {...props}
        >
            {loading ? "Loading..." : children}
        </button>
    );
}

export default Button;
