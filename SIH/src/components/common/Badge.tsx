import React from 'react';
import { PriorityLevel, CaseStatus, WalletRole } from '../../types/investigation';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'high' | 'medium' | 'low' | 'success' | 'cyan' | 'purple' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  icon,
}) => {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs font-semibold',
    lg: 'px-3 py-1.5 text-sm font-semibold',
  };

  const variantClasses = {
    default: 'bg-slate-100 text-slate-700 border border-slate-200',
    high: 'bg-red-50 text-red-700 border border-red-200/80 shadow-sm',
    medium: 'bg-amber-50 text-amber-700 border border-amber-200/80',
    low: 'bg-slate-100 text-slate-600 border border-slate-200',
    success: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
    cyan: 'bg-cyan-50 text-cyan-800 border border-cyan-200',
    purple: 'bg-purple-50 text-purple-700 border border-purple-200',
    outline: 'bg-transparent text-slate-600 border border-slate-300',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium tracking-wide ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
};

export const PriorityBadge: React.FC<{ priority: PriorityLevel }> = ({ priority }) => {
  if (priority === 'HIGH') {
    return (
      <Badge variant="high">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
        HIGH PRIORITY
      </Badge>
    );
  }
  if (priority === 'MEDIUM') {
    return (
      <Badge variant="medium">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
        MEDIUM PRIORITY
      </Badge>
    );
  }
  return (
    <Badge variant="low">
      <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
      LOW PRIORITY
    </Badge>
  );
};

export const StatusBadge: React.FC<{ status: CaseStatus }> = ({ status }) => {
  switch (status) {
    case 'ANALYSIS_COMPLETE':
      return (
        <Badge variant="success">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          ANALYSIS COMPLETE
        </Badge>
      );
    case 'ANALYZING':
      return (
        <Badge variant="cyan">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping"></span>
          ANALYZING WALLET
        </Badge>
      );
    case 'IN_PROGRESS':
      return (
        <Badge variant="purple">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
          IN PROGRESS
        </Badge>
      );
    default:
      return <Badge variant="outline">PENDING REVIEW</Badge>;
  }
};

export const RoleBadge: React.FC<{ role: WalletRole }> = ({ role }) => {
  switch (role) {
    case 'REPORTED_SUSPECT':
      return (
        <Badge variant="high">
          REPORTED SUSPECT
        </Badge>
      );
    case 'PRIORITY_LEAD':
      return (
        <Badge variant="high">
          PRIORITY LEAD
        </Badge>
      );
    case 'POTENTIAL_VASP':
      return (
        <Badge variant="purple">
          POTENTIAL VASP
        </Badge>
      );
    case 'VICTIM':
      return (
        <Badge variant="cyan">
          VICTIM WALLET
        </Badge>
      );
    default:
      return (
        <Badge variant="default">
          INTERMEDIATE
        </Badge>
      );
  }
};
