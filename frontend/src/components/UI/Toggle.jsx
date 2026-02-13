import { motion } from 'framer-motion';

const Toggle = ({ checked = false, onChange, disabled = false, label = '' }) => {
  return (
    <div className="flex items-center gap-3">
      <motion.button
        onClick={() => !disabled && onChange && onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          checked ? 'bg-neon-blue' : 'bg-neutral-gray/30'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        disabled={disabled}
        role="switch"
        aria-checked={checked}
        aria-label={label}
      >
        <motion.div
          initial={false}
          animate={{ x: checked ? 20 : 4 }}
          transition={{ duration: 0.2 }}
          className="h-5 w-5 rounded-full bg-neutral-white shadow-md"
        />
      </motion.button>
      {label && <label className="text-sm font-medium text-neutral-white">{label}</label>}
    </div>
  );
};

export default Toggle;
