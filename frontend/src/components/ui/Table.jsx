function Table({ columns, data }) {
    return (
        <div className="overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900">
            {/* wrapper always allows horizontal scroll */}
            <div className="min-w-full">
                <table className="w-full min-w-max border-collapse">
                    <thead>
                        <tr className="border-b border-zinc-800 bg-zinc-950">
                            {columns.map((column) => (
                                <th
                                    key={column.key}
                                    className="px-3 py-3 text-left text-sm font-medium text-zinc-400 sm:px-4"
                                >
                                    {column.title}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {data.map((row, index) => (
                            <tr
                                key={index}
                                className="border-b border-zinc-800 transition hover:bg-zinc-800/50"
                            >
                                {columns.map((column) => (
                                    <td
                                        key={column.key}
                                        className="px-3 py-3 text-sm text-zinc-200 sm:px-4 whitespace-nowrap"
                                    >
                                        {row[column.key]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Table;
