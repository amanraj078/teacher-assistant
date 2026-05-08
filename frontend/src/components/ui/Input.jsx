function Input({ label, error, helperText, icon, className = "", ...props }) {
    return (
        <div className="space-y-2">
            {label && (
                <label className="text-sm font-medium text-zinc-300">
                    {label}
                </label>
            )}

            <div className="relative">
                {icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
                        {icon}
                    </div>
                )}

                <input
                    className={`
            w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3
            text-sm text-white outline-none transition-all
            placeholder:text-zinc-500
            focus:border-violet-500
            ${icon ? "pl-10" : ""}
            ${error ? "border-red-500" : ""}
            ${className}
          `}
                    {...props}
                />
            </div>

            {error ? (
                <p className="text-sm text-red-400">{error}</p>
            ) : helperText ? (
                <p className="text-sm text-zinc-500">{helperText}</p>
            ) : null}
        </div>
    );
}

export default Input;
