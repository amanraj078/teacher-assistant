import { motion } from "motion/react";

function PageContainer({ children }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.12, ease: "easeOut" }}
            className="space-y-6"
        >
            {children}
        </motion.div>
    );
}

export default PageContainer;
