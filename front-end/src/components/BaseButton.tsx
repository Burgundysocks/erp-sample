import { Button, ButtonProps, CircularProgress } from '@mui/material';
import { MouseEvent } from 'react';

interface BaseButtonProps extends Omit<ButtonProps, 'onClick'> {
  loading?: boolean;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
}

export default function BaseButton({
  children,
  loading = false,
  disabled,
  onClick,
  variant = 'contained',
  size = 'medium',
  startIcon,
  ...rest
}: BaseButtonProps) {
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (loading || disabled) return;
    onClick?.(e);
  };

  return (
    <Button
      variant={variant}
      size={size}
      disabled={disabled || loading}
      onClick={handleClick}
      startIcon={loading ? <CircularProgress size={16} color="inherit" /> : startIcon}
      {...rest}
    >
      {children}
    </Button>
  );
}
