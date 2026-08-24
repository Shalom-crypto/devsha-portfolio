import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[300] bg-ink-900 flex items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-sm text-paper-300 flex items-center gap-3"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-signal-bright animate-pulse" />
            <span>initializing_portfolio.js</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
