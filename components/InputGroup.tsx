
import React from 'react';

interface InputGroupProps {
  label: string;
  id: string;
  name?: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  readOnly?: boolean;
  icon?: string;
}

const InputGroup: React.FC<InputGroupProps> = ({ label, id, name, type = 'text', value, onChange, placeholder, required = false, error, readOnly = false, icon }) => {
  const baseClasses = "block w-full px-3 py-2 border rounded-md shadow-sm placeholder-gray-400 focus:outline-none sm:text-sm";
  const errorClasses = "border-red-500 text-red-900 placeholder-red-300 focus:ring-red-500 focus:border-red-500";
  const normalClasses = "border-gray-300 focus:ring-teal-500 focus:border-teal-500";
  const readOnlyClasses = "bg-gray-100 text-gray-600 cursor-not-allowed";
  
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="relative">
        <input
          type={type}
          id={id}
          name={name || id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          readOnly={readOnly}
          className={`${baseClasses} ${error ? errorClasses : normalClasses} ${readOnly ? readOnlyClasses : ''} ${icon ? 'pr-10' : ''}`}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        {icon && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <i className={`${icon} text-gray-400`}></i>
          </div>
        )}
      </div>
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
};

export default InputGroup;
