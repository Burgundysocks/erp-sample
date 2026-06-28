import { Divider } from '@mui/material';

interface BaseDividerProps {
  orientation?: 'horizontal' | 'vertical';
  label?: string;
  color?: string;
  thickness?: number;
}

export default function BaseDivider({
  orientation = 'horizontal',
  label,
  color,
  thickness = 1,
}: BaseDividerProps) {
  return (
    <Divider
      orientation={orientation}
      flexItem={orientation === 'vertical'}
      sx={{
        borderColor: color,
        borderBottomWidth: orientation === 'horizontal' ? thickness : undefined,
        borderRightWidth: orientation === 'vertical' ? thickness : undefined,
      }}
    >
      {label}
    </Divider>
  );
}
