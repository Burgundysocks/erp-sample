import { Chip, ChipProps } from '@mui/material';

interface BaseChipProps {
  label: string;
  onDelete?: (label: string) => void;
  onClick?: (label: string) => void;
  color?: ChipProps['color'];
  variant?: ChipProps['variant'];
  size?: ChipProps['size'];
  disabled?: boolean;
}

export default function BaseChip({
  label,
  onDelete,
  onClick,
  color,
  variant,
  size,
  disabled,
}: BaseChipProps) {
  return (
    <Chip
      label={label}
      color={color}
      variant={variant}
      size={size}
      disabled={disabled}
      onClick={onClick ? () => onClick(label) : undefined}
      onDelete={onDelete ? () => onDelete(label) : undefined}
    />
  );
}
