import React from 'react';
import { cn } from '../../utils/cn';

const Textarea = ({ 
  placeholder = '',
  className = '',
  value,
  onChange,
  disabled = false,
  required = false,
  rows = 4,
  ...props 
}) => {
  const baseClasses = 'w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500 resize-none transition-colors';
  
  const classes = cn(
    baseClasses,
    disabled && 'opacity-50 cursor-not-allowed',
    className
  );
  
  return (
    <textarea
      placeholder={placeholder}
      className={classes}
      value={value}
      onChange={onChange}
      disabled={disabled}
      required={required}
      rows={rows}
      {...props}
    />
  );
};

export default Textarea;