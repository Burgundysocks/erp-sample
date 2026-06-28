import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from '@mui/material';
import { ReactNode } from 'react';

interface BaseModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  title?: string;
  children?: ReactNode;
  confirmText?: string;
  cancelText?: string;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  hideActions?: boolean;
}

export default function BaseModal({
  open,
  onClose,
  onConfirm,
  title,
  children,
  confirmText = '확인',
  cancelText = '취소',
  maxWidth = 'sm',
  hideActions,
}: BaseModalProps) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth={maxWidth} fullWidth>
      {title && <DialogTitle>{title}</DialogTitle>}
      {children && <DialogContent>{children}</DialogContent>}
      {!hideActions && (
        <DialogActions>
          <Button onClick={onClose} color="inherit">
            {cancelText}
          </Button>
          {onConfirm && (
            <Button onClick={onConfirm} variant="contained">
              {confirmText}
            </Button>
          )}
        </DialogActions>
      )}
    </Dialog>
  );
}
