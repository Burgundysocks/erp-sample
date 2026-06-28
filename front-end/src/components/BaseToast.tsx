import { Alert, Snackbar, SnackbarProps } from '@mui/material';

interface BaseToastProps {
  open: boolean;
  message: string;
  severity?: 'success' | 'warning' | 'error' | 'info';
  duration?: number;
  onClose: () => void;
  anchorOrigin?: SnackbarProps['anchorOrigin'];
}

export default function BaseToast({
  open,
  message,
  severity = 'info',
  duration = 3000,
  onClose,
  anchorOrigin = { vertical: 'bottom', horizontal: 'center' },
}: BaseToastProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={duration}
      onClose={onClose}
      anchorOrigin={anchorOrigin}
    >
      <Alert severity={severity} onClose={onClose} sx={{ width: '100%' }}>
        {message}
      </Alert>
    </Snackbar>
  );
}
