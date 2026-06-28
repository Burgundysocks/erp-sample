import { Alert, AlertTitle } from '@mui/material';
import { ReactNode } from 'react';

interface BaseAlertProps {
  severity: 'success' | 'warning' | 'error' | 'info';
  children: ReactNode;
  onClose?: () => void;
  title?: string;
  variant?: 'standard' | 'filled' | 'outlined';
}

export default function BaseAlert({
  severity,
  children,
  onClose,
  title,
  variant = 'standard',
}: BaseAlertProps) {
  return (
    <Alert severity={severity} variant={variant} onClose={onClose}>
      {title && <AlertTitle>{title}</AlertTitle>}
      {children}
    </Alert>
  );
}
