import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`bg-cream rounded-2xl shadow-sm border border-secondary/20 p-4 ${onClick ? 'cursor-pointer active:scale-98 transition-transform' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;