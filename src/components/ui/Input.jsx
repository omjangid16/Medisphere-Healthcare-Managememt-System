import React, { useState, forwardRef, useEffect } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const Input = forwardRef(({ 
  label, 
  name, 
  type = 'text', 
  error, 
  className = '', 
  placeholder = '',
  required = false,
  ...props 
}, ref) => {
  const { t } = useApp();
  const [showPassword, setShowPassword] = useState(false);
  const [capsLockActive, setCapsLockActive] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);

  // Detect active Caps Lock
  const handleKeyDown = (e) => {
    if (e.getModifierState && type === 'password') {
      setCapsLockActive(e.getModifierState('CapsLock'));
    }
  };

  const handleKeyUp = (e) => {
    if (e.getModifierState && type === 'password') {
      setCapsLockActive(e.getModifierState('CapsLock'));
    }
  };

  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  const handleFocus = (e) => {
    setIsFocused(true);
    if (props.onFocus) props.onFocus(e);
  };

  const handleBlur = (e) => {
    setIsFocused(false);
    setHasValue(!!e.target.value);
    if (props.onBlur) props.onBlur(e);
  };

  const handleChange = (e) => {
    setHasValue(!!e.target.value);
    if (props.onChange) props.onChange(e);
  };

  return (
    <div className={`relative mb-5 w-full text-left`}>
      {/* Floating Label Container */}
      <div className="relative">
        <input
          {...props}
          ref={ref}
          name={name}
          type={inputType}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          placeholder={placeholder}
          className={`glass-input w-full px-4 pt-6 pb-2 rounded-2xl text-sm transition-all duration-300 font-medium ${
            error ? 'border-red-400 focus:border-red-500' : 'border-slate-200 focus:shadow-neon-blue dark:focus:shadow-neon-teal'
          } ${className}`}
        />
        
        {/* Floating Label */}
        {label && (
          <label 
            className={`absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-all duration-300 text-xs font-semibold ${
              isFocused || hasValue || props.value
                ? 'top-3 scale-90 -translate-y-0 text-primary dark:text-secondary' 
                : 'text-slate-400 dark:text-slate-500'
            }`}
          >
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}

        {/* Password Visibility Toggle */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {/* Caps Lock Indicator */}
      {capsLockActive && (
        <div className="absolute right-10 top-1/2 -translate-y-1/2 flex items-center gap-1 text-amber-500 animate-pulse text-[10px] font-bold">
          <AlertCircle size={12} />
          {t('capsLock')}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <span className="flex items-center gap-1 mt-1.5 ml-2 text-xs font-semibold text-red-500 animate-headShake">
          <AlertCircle size={14} />
          {error.message || error}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
