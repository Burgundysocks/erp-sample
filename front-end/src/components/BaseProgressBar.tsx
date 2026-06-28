import { Box, CircularProgress, LinearProgress, Typography } from '@mui/material';

interface BaseProgressBarProps {
  value?: number;
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';
  showLabel?: boolean;
  variant?: 'linear' | 'circular';
  size?: number;
}

export default function BaseProgressBar({
  value,
  color = 'primary',
  showLabel = false,
  variant = 'linear',
  size = 40,
}: BaseProgressBarProps) {
  const isIndeterminate = value === undefined;
  const displayValue = value ?? 0;

  if (variant === 'circular') {
    return (
      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        <CircularProgress
          variant={isIndeterminate ? 'indeterminate' : 'determinate'}
          value={displayValue}
          color={color}
          size={size}
        />
        {showLabel && !isIndeterminate && (
          <Box
            sx={{
              top: 0, left: 0, bottom: 0, right: 0,
              position: 'absolute',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography variant="caption" sx={{ fontWeight: 700 }}>
              {displayValue}%
            </Typography>
          </Box>
        )}
      </Box>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
      {showLabel && !isIndeterminate && (
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 0.5 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {displayValue}%
          </Typography>
        </Box>
      )}
      <LinearProgress
        variant={isIndeterminate ? 'indeterminate' : 'determinate'}
        value={displayValue}
        color={color}
      />
    </Box>
  );
}
