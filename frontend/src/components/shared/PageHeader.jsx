function PageHeader({ title, description, actions }) {
    return (
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
                <h1 className="text-3xl font-semibold tracking-tight">
                    {title}
                </h1>

                {description && (
                    <p className="mt-2 text-sm text-zinc-400">{description}</p>
                )}
            </div>

            {actions && (
                <div className="flex w-full items-center justify-start gap-3 md:w-auto md:justify-end md:flex-nowrap flex-wrap">
                    {actions}
                </div>
            )}
        </div>
    );
}

export default PageHeader;
