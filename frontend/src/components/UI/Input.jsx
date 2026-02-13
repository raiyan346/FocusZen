import { motion } from 'framer-motion';

const Input = ({
  type = 'text',
  placeholder = '',
  value = '',
  onChange = () => {},
  error = '',
  label = '',
  disabled = false,
  hint = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-neutral-white mb-2">
          {label}
        </label>
      )}
      <motion.input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`w-full px-4 py-2.5 text-sm rounded-lg glass border transition-all focus:outline-none font-medium ${
          disabled
            ? 'opacity-50 cursor-not-allowed'
            : error
            ? 'border-red-500/50 focus:border-red-500 focus:ring-1 focus:ring-red-500/30'
            : 'border-neutral-gray/30 focus:border-neon-blue/50 focus:ring-1 focus:ring-neon-blue/20'
        }`}
        whileFocus={{ scale: 1.01 }}
        {...props}
      />
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-400 text-sm mt-2 font-medium"
        >
          ✗ {error}
        </motion.p>
      )}
      {hint && !error && (
        <p className="text-neutral-gray/60 text-xs mt-1.5">{hint}</p>
      )}
    </div>
  );
};

export default Input;
