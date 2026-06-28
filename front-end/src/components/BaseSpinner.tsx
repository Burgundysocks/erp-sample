import { Backdrop, Box, CircularProgress, Typography } from '@mui/material';

interface BaseSpinnerProps {
  size?: number;
  color?: 'primary' | 'secondary' | 'inherit';
  overlay?: boolean;
  message?: string;
}

export default function BaseSpinner({
  size = 40,
  color = 'primary',
  overlay = false,
  message,
}: BaseSpinnerProps) {
  const spinner = (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
      <CircularProgress size={size} color={color} />
      {message && (
        <Typography variant="body2" sx={{ color: overlay ? 'white' : 'text.secondary' }}>
          {message}
        </Typography>
      )}
    </Box>
  );

  if (overlay) {
    return (
      <Backdrop open sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, color: '#fff', flexDirection: 'column', gap: 1 }}>
        {spinner}
      </Backdrop>
    );
  }

  return spinner;
}
