import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../lib/utils";

export default function Toast({ toast }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -18, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
          className={cn(
            "fixed left-1/2 top-5 z-[80] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-2xl px-5 py-3 text-center text-sm font-medium text-white shadow-2xl shadow-black/15",
            toast.type === "error" ? "bg-destructive" : "bg-primary",
          )}
        >
          {toast.message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
