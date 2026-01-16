import React from 'react';
import { clsx } from 'clsx';

export const Card = ({ children, className, title, action }: { children?: React.ReactNode; className?: string; title?: string; action?: React.ReactNode }) => (
  <div className={clsx("bg-navyval border border-white/5 shadow-lg relative overflow-hidden", className)}>
    {/* Decorative corner markers */}
    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan/50"></div>
    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan/50"></div>
    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan/50"></div>
    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan/50"></div>
    
    {(title || action) && (
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/5">
        {title && <h3 className="text-sm font-bold text-cyan uppercase tracking-wider">{title}</h3>}
        {action && <div>{action}</div>}
      </div>
    )}
    <div className="p-4">{children}</div>
  </div>
);

export const Badge = ({ status }: { status: 'VERIFIED' | 'MANIPULATED' | 'REVIEW' | 'OFFLINE' }) => {
  const styles = {
    VERIFIED: "bg-safe/10 text-safe border-safe",
    MANIPULATED: "bg-danger/10 text-danger border-danger",
    REVIEW: "bg-amber/10 text-amber border-amber",
    OFFLINE: "bg-gray-500/10 text-gray-400 border-gray-500",
  };

  return (
    <span className={clsx("px-3 py-1 rounded text-xs font-bold border uppercase tracking-wider", styles[status] || styles.OFFLINE)}>
      {status === 'REVIEW' ? 'REVIEW REQUIRED' : status}
    </span>
  );
};

export const Button = ({ 
  variant = 'primary', 
  children, 
  onClick, 
  disabled, 
  className 
}: { 
  variant?: 'primary' | 'danger' | 'outline'; 
  children?: React.ReactNode; 
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) => {
  const base = "px-6 py-2 font-bold text-sm tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-cyan/10 text-cyan border border-cyan hover:bg-cyan hover:text-navy hover:shadow-[0_0_15px_rgba(0,208,255,0.4)]",
    danger: "bg-danger/10 text-danger border border-danger hover:bg-danger hover:text-white hover:shadow-[0_0_15px_rgba(255,94,94,0.4)]",
    outline: "bg-transparent text-gray-400 border border-gray-600 hover:border-gray-300 hover:text-white"
  };

  return (
    <button onClick={onClick} disabled={disabled} className={clsx(base, variants[variant], className)}>
      {children}
    </button>
  );
};