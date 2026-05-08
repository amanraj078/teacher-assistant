function Card({ title, subtitle, actions, children, className = "" }) {
    return (
        <div
            className={`rounded-2xl border border-zinc-800 bg-zinc-900 p-4 md:p-5 ${className}`}
        >
            {(title || subtitle || actions) && (
                <div className="mb-4 flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
                    <div>
                        {title && (
                            <h3 className="text-lg font-semibold">{title}</h3>
                        )}

                        {subtitle && (
                            <p className="mt-1 text-sm text-zinc-400">
                                {subtitle}
                            </p>
                        )}
                    </div>

                    {actions && (
                        <div className="flex items-center gap-3">{actions}</div>
                    )}
                </div>
            )}

            {children}
        </div>
    );
}

export default Card;
