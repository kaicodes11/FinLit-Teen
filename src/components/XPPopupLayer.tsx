import { AnimatePresence, motion } from 'motion/react';
import { Zap } from 'lucide-react';
import { XPPopupEvent } from '../types/finlit';

interface XPPopupLayerProps {
  popups: XPPopupEvent[];
}

export function XPPopupLayer({ popups }: XPPopupLayerProps) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed top-16 right-4 sm:right-6 z-50 flex flex-col items-end gap-2"
    >
      <AnimatePresence>
        {popups.map((popup) => (
          <motion.div
            key={popup.id}
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.94 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2.5 bg-[#0B1B3B] text-white px-4 py-2.5 rounded-xl shadow-lg border border-amber-400/30"
          >
            <Zap className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" aria-hidden="true" />
            <div className="flex items-baseline gap-2">
              <span className="font-mono font-semibold text-amber-300 text-sm tabular-nums">
                +{popup.amount} XP
              </span>
              <span className="text-xs text-slate-200 max-w-[200px] truncate">
                {popup.reason}
              </span>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
