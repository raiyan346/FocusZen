import { motion } from 'framer-motion';
import { AlertCircle, X } from 'lucide-react';

const ErrorAlert = ({ message = '', onClose, visible = true }) => {
  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.3 }}
      className="w-full px-4 py-3 rounded-md border border-red-400/30 bg-red-400/10 flex items-start gap-3 text-red-400"
    >
      <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
      <p className="text-sm flex-1">{message}</p>
      {onClose && (
        <motion.button
          onClick={onClose}
          className="flex-shrink-0 hover:text-red-300"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <X size={18} />
        </motion.button>
      )}
    </motion.div>
  );
};

export default ErrorAlert;
