const Textarea = ({
  label = '',
  placeholder = '',
  value = '',
  onChange,
  error = '',
  disabled = false,
  rows = 4,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && <label className="block text-sm font-medium text-neutral-white mb-2">{label}</label>}
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        rows={rows}
        className={`w-full px-4 py-3 rounded-md glass border border-neutral-gray/20 text-neutral-white placeholder-neutral-gray/50 focus:outline-none focus:ring-2 focus:ring-neon-blue focus:ring-offset-2 focus:ring-offset-primary-900 transition-all duration-300 resize-none ${
          error ? 'border-red-400/50 focus:ring-red-400' : ''
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
    </div>
  );
};

export default Textarea;
