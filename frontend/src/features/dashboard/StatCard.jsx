import { motion } from "motion/react";

import Card from "../../components/ui/Card";

function StatCard({ title, value, change }) {
    return (
        <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.12, ease: "easeOut" }}
        >
            <Card className="h-full">
                <div className="space-y-3">
                    <p className="text-sm text-zinc-400">{title}</p>

                    <div className="flex items-end justify-between">
                        <h2 className="text-3xl font-semibold tracking-tight">
                            {value}
                        </h2>

                        <span className="rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-400">
                            {change}
                        </span>
                    </div>
                </div>
            </Card>
        </motion.div>
    );
}

export default StatCard;
