import { motion, AnimatePresence } from 'framer-motion';

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary-900/80 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 ${sizes[size]} w-full mx-2 max-h-[80vh] overflow-y-auto`}
          >
            <div className="glass-premium rounded-lg p-6 shadow-xl">
              {title && (
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-neutral-white">{title}</h2>
                  <button
                    onClick={onClose}
                    className="text-neutral-gray hover:text-neutral-white text-2xl flex items-center justify-center w-8 h-8 hover:bg-primary-800/50 rounded-lg transition-all duration-200"
                  >
                    ✕
                  </button>
                </div>
              )}
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Modal;
