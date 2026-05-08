import Button from "./Button";

function EmptyState({ icon, title, description, actionLabel, onAction }) {
    return (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/40 px-8 py-16 text-center">
            {icon && <div className="mb-4 text-zinc-500">{icon}</div>}

            <h3 className="text-xl font-semibold">{title}</h3>

            <p className="mt-2 max-w-md text-sm text-zinc-400">{description}</p>

            {actionLabel && (
                <Button className="mt-6" onClick={onAction}>
                    {actionLabel}
                </Button>
            )}
        </div>
    );
}

export default EmptyState;
