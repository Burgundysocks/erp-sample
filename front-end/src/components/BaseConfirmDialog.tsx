import ErrorIcon from '@mui/icons-material/Error';
import InfoIcon from '@mui/icons-material/Info';
import WarningIcon from '@mui/icons-material/Warning';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material';

interface BaseConfirmDialogProps {
  open: boolean;
  message: string;
  description?: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
  severity?: 'warning' | 'error' | 'info';
}

const severityConfig = {
  warning: { icon: WarningIcon, color: 'warning.main' },
  error: { icon: ErrorIcon, color: 'error.main' },
  info: { icon: InfoIcon, color: 'info.main' },
};

export default function BaseConfirmDialog({
  open,
  message,
  description,
  onConfirm,
  onCancel,
  confirmText = '확인',
  cancelText = '취소',
  severity = 'warning',
}: BaseConfirmDialogProps) {
  const { icon: Icon, color } = severityConfig[severity];

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="xs" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Icon sx={{ color }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            {message}
          </Typography>
        </Box>
      </DialogTitle>
      {description && (
        <DialogContent>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {description}
          </Typography>
        </DialogContent>
      )}
      <DialogActions>
        <Button onClick={onCancel} color="inherit">
          {cancelText}
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          color={severity === 'error' ? 'error' : severity === 'warning' ? 'warning' : 'primary'}
        >
          {confirmText}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
