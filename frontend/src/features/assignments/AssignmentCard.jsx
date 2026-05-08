import { motion } from "motion/react";

import Card from "../../components/ui/Card";
import Badge from "../../components/ui/Badge";

function AssignmentCard({ assignment }) {
    return (
        <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.12, ease: "easeOut" }}
        >
            <Card>
                <div className="space-y-4">
                    <div className="flex items-start justify-between">
                        <div>
                            <h3 className="text-lg font-semibold">
                                {assignment.title}
                            </h3>

                            <p className="mt-1 text-sm text-zinc-400">
                                Due {assignment.dueDate}
                            </p>
                        </div>

                        <Badge
                            variant={
                                assignment.status === "Published"
                                    ? "success"
                                    : "warning"
                            }
                        >
                            {assignment.status}
                        </Badge>
                    </div>

                    {assignment.optimistic && (
                        <p className="text-xs text-violet-400">Syncing...</p>
                    )}
                </div>
            </Card>
        </motion.div>
    );
}

export default AssignmentCard;
