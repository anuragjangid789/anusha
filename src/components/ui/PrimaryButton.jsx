import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export function PrimaryButton({
  label,
  onClick,
  showPlayIcon = true,
  icon = null,
  className = '',
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 450, damping: 26 }}
      className={`w-full rounded-full bg-[#DB2777] hover:bg-[#BE185D] text-white font-display font-bold text-[19px] leading-none py-[17px] px-7 flex items-center justify-center gap-2.5 cursor-pointer select-none shadow-[0_8px_20px_-6px_rgba(219,39,119,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B102E] ${className}`}
    >
      <span>{label}</span>
      {icon ? (
        icon
      ) : showPlayIcon ? (
        <Play className="w-4 h-4 fill-white text-white translate-y-[0.5px]" aria-hidden="true" />
      ) : null}
    </motion.button>
  );
}
