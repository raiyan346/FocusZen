import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const Select = ({ options = [], value, onChange, placeholder = 'Select...', disabled = false, label = '' }) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedLabel = options.find(opt => opt.value === value)?.label || placeholder;

  return (
    <div className="relative">
      {label && <label className="block text-sm font-medium text-neutral-white mb-2">{label}</label>}
      <motion.button
        onClick={() => !disabled && setIsOpen(!isOpen)}
        className={`w-full px-4 py-2.5 rounded-md text-left flex items-center justify-between ${
          isOpen ? 'glass-premium' : 'glass'
        } border border-neutral-gray/20 focus:outline-none focus:ring-2 focus:ring-neon-blue focus:ring-offset-2 focus:ring-offset-primary-900 ${
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        }`}
        disabled={disabled}
      >
        <span className={value ? 'text-neutral-white' : 'text-neutral-gray/50'}>{selectedLabel}</span>
        <ChevronDown size={18} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </motion.button>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="absolute z-40 w-full mt-2 glass-premium rounded-md border border-neutral-gray/20 overflow-hidden"
        >
          {options.map((option) => (
            <motion.button
              key={option.value}
              onClick={() => {
                onChange && onChange(option.value);
                setIsOpen(false);
              }}
              className={`w-full px-4 py-2.5 text-left transition-colors ${
                value === option.value
                  ? 'bg-neon-blue/20 text-neon-blue-light border-l-2 border-l-neon-blue'
                  : 'text-neutral-white hover:bg-white/10'
              }`}
              whileHover={{ x: 4 }}
            >
              {option.label}
            </motion.button>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default Select;
