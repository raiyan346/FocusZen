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
        <label className="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wider">
          {label}
        </label>
      )}
      <motion.div
        className="relative"
        whileFocus={{ scale: 1.02 }}
      >
        <motion.input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`w-full px-4 py-3 text-sm rounded-lg border-2 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-300 focus:outline-none ${
            disabled
              ? 'opacity-50 cursor-not-allowed border-gray-300 dark:border-gray-700'
              : error
              ? 'border-rose-500 focus:border-rose-600 focus:shadow-glow-rose focus:ring-2 focus:ring-rose-500/30'
              : 'border-primary-300 dark:border-primary-700 focus:border-primary-550 focus:shadow-glow-primary focus:ring-2 focus:ring-primary-500/30'
          }`}
          whileFocus={{ scale: 1.02 }}
          {...props}
        />
        {!disabled && !error && (
          <motion.div
            className="absolute inset-0 pointer-events-none rounded-lg bg-gradient-to-r from-primary-500/0 to-primary-500/0"
            whileFocus={{
              boxShadow: '0 0 20px rgba(14, 165, 233, 0.3)',
            }}
            transition={{ duration: 0.3 }}
          />
        )}
      </motion.div>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-rose-500 text-sm mt-1.5 flex items-center gap-1 font-medium"
        >
          ✗ {error}
        </motion.p>
      )}
      {hint && !error && (
        <p className="text-gray-500 dark:text-gray-400 text-xs mt-1.5">{hint}</p>
      )}
    </div>
  );
};

export default Input;
