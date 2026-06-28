import InboxIcon from '@mui/icons-material/Inbox';
import { Box, Typography } from '@mui/material';
import { ReactNode } from 'react';

interface BaseEmptyStateProps {
  message?: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
}

export default function BaseEmptyState({
  message = '데이터가 없습니다.',
  description,
  action,
  icon,
}: BaseEmptyStateProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 6,
        px: 2,
        gap: 1,
        color: 'text.secondary',
      }}
    >
      {icon ?? <InboxIcon sx={{ fontSize: 64, opacity: 0.4 }} />}
      <Typography variant="body1" sx={{ fontWeight: 500 }}>
        {message}
      </Typography>
      {description && (
        <Typography variant="body2" sx={{ color: 'text.disabled', textAlign: 'center' }}>
          {description}
        </Typography>
      )}
      {action && <Box sx={{ mt: 1 }}>{action}</Box>}
    </Box>
  );
}
