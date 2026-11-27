import { motion } from 'motion/react';
import { MessageSquare } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { EDITORIAL_EASE } from './MotionPrimitives';

export default function WhatsAppFloatingButton() {
  return (
    <motion.a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with the chambers"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5, ease: EDITORIAL_EASE }}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0 }}
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[2px] border border-[#FAFAF8]/25 bg-[#202A3D] px-3.5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#FAFAF8] transition-colors duration-300 hover:bg-[#151C29] sm:right-6 sm:bottom-6 sm:px-4 sm:py-3"
    >
      <MessageSquare size={17} strokeWidth={1.75} aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp</span>
    </motion.a>
  );
}
