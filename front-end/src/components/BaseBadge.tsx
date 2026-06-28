import { Badge } from '@mui/material';
import { ReactNode } from 'react';

interface BaseBadgeProps {
  count?: number;
  label?: string;
  color?: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success';
  max?: number;
  showZero?: boolean;
  children: ReactNode;
}

export default function BaseBadge({
  count,
  color = 'error',
  max = 99,
  showZero,
  children,
}: BaseBadgeProps) {
  return (
    <Badge badgeContent={count} color={color} max={max} showZero={showZero}>
      {children}
    </Badge>
  );
}
