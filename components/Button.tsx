import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className, ...props }) => {
  const baseClasses = "w-full text-white font-bold py-3 px-6 rounded-lg shadow-lg disabled:cursor-not-allowed transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-opacity-50";

  const variantClasses =
    variant === 'primary'
      ? "bg-purple-600 hover:bg-purple-700 disabled:bg-gray-500 focus:ring-purple-500"
      : "bg-gray-700 hover:bg-gray-600 disabled:bg-gray-500 focus:ring-gray-500";

  return (
    <button className={`${baseClasses} ${variantClasses} ${className || ''}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
