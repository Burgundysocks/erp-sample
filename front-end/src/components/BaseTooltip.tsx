import { Tooltip, TooltipProps } from '@mui/material';
import { ReactElement, ReactNode } from 'react';

interface BaseTooltipProps {
  title: string | ReactNode;
  children: ReactElement;
  placement?: TooltipProps['placement'];
  arrow?: boolean;
  delay?: number;
}

export default function BaseTooltip({
  title,
  children,
  placement = 'top',
  arrow = true,
  delay = 300,
}: BaseTooltipProps) {
  return (
    <Tooltip title={title} placement={placement} arrow={arrow} enterDelay={delay}>
      {children}
    </Tooltip>
  );
}
