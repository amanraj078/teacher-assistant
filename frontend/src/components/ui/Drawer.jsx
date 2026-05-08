import { motion, AnimatePresence } from "motion/react";

function Drawer({ open, onClose, title, children }) {
    return (
        <AnimatePresence>
            {open && (
                <>
                    <motion.div
                        className="fixed inset-0 z-40 bg-black/60"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.12, ease: "easeOut" }}
                        onClick={onClose}
                    />

                    <motion.div
                        className="fixed right-0 top-0 z-50 h-full w-full max-w-md border-l border-zinc-800 bg-zinc-900 p-6"
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ duration: 0.18, ease: "easeOut" }}
                    >
                        <h2 className="mb-6 text-xl font-semibold">{title}</h2>

                        {children}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

export default Drawer;
