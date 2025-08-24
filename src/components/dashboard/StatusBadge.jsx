import React from 'react';
import { CheckCircle, Clock3, XCircle } from 'lucide-react';

const statusConfig = {
  confirmed: { 
    icon: CheckCircle, 
    color: 'bg-green-100 text-green-800',
    iconColor: 'text-green-500'
  },
  pending: { 
    icon: Clock3, 
    color: 'bg-yellow-100 text-yellow-800',
    iconColor: 'text-yellow-500'
  },
  cancelled: { 
    icon: XCircle, 
    color: 'bg-red-100 text-red-800',
    iconColor: 'text-red-500'
  },
  completed: { 
    icon: CheckCircle, 
    color: 'bg-blue-100 text-blue-800',
    iconColor: 'text-blue-500'
  },
  default: { 
    icon: Clock3, 
    color: 'bg-gray-100 text-gray-800',
    iconColor: 'text-gray-500'
  }
};

const paymentStatusConfig = {
  paid: { color: 'bg-green-100 text-green-800' },
  pending: { color: 'bg-yellow-100 text-yellow-800' },
  failed: { color: 'bg-red-100 text-red-800' },
  default: { color: 'bg-gray-100 text-gray-800' }
};

export const getStatusIcon = (status) => {
  const config = statusConfig[status] || statusConfig.default;
  const Icon = config.icon;
  return <Icon className={`w-5 h-5 ${config.iconColor}`} />;
};

export const getStatusColor = (status) => {
  const config = statusConfig[status] || statusConfig.default;
  return config.color;
};

export const getPaymentStatusColor = (status) => {
  const config = paymentStatusConfig[status] || paymentStatusConfig.default;
  return config.color;
};

export const StatusBadge = ({ status, type = 'booking' }) => {
  const colorClass = type === 'payment' 
    ? getPaymentStatusColor(status) 
    : getStatusColor(status);
    
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
      {status}
    </span>
  );
};

export const StatusIcon = ({ status }) => {
  return getStatusIcon(status);
};

export default StatusBadge;
