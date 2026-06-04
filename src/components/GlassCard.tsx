import React from 'react';
import { useStore } from '../store/useStore';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  onClick,
  hoverable = true,
}) => {
  const { theme } = useStore();
  const isDark = theme === 'dark';

  const baseStyle = isDark ? 'glass-panel' : 'glass-panel-light';
  const hoverStyle = hoverable
    ? isDark
      ? 'glass-card-hover cursor-pointer'
      : 'glass-card-hover-light cursor-pointer'
    : '';

  return (
    <div
      onClick={onClick}
      className={`rounded-2xl p-6 transition-all duration-300 ${baseStyle} ${hoverStyle} ${className}`}
    >
      {children}
    </div>
  );
};
