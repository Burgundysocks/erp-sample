import { Box, Typography } from '@mui/material';
import { ReactNode } from 'react';

interface BaseFormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  labelWidth?: number | string;
  direction?: 'horizontal' | 'vertical';
}

export default function BaseFormField({
  label,
  required,
  error,
  children,
  labelWidth = 120,
  direction = 'vertical',
}: BaseFormFieldProps) {
  const labelEl = (
    <Typography
      variant="body2"
      sx={{
        fontWeight: 500,
        color: error ? 'error.main' : 'text.primary',
        minWidth: direction === 'horizontal' ? labelWidth : undefined,
        flexShrink: 0,
        pt: direction === 'horizontal' ? 1 : 0,
        mb: direction === 'vertical' ? 0.5 : 0,
      }}
    >
      {label}
      {required && (
        <Typography component="span" sx={{ color: 'error.main', ml: 0.5 }}>
          *
        </Typography>
      )}
    </Typography>
  );

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: direction === 'horizontal' ? 'row' : 'column',
        gap: direction === 'horizontal' ? 2 : 0,
        alignItems: direction === 'horizontal' ? 'flex-start' : 'stretch',
        mb: 2,
      }}
    >
      {labelEl}
      <Box sx={{ flex: 1 }}>
        {children}
        {error && (
          <Typography variant="caption" sx={{ color: 'error.main', mt: 0.5, display: 'block' }}>
            {error}
          </Typography>
        )}
      </Box>
    </Box>
  );
}
