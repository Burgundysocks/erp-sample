import { TextField, TextFieldProps } from '@mui/material';
import { ChangeEvent, FocusEvent } from 'react';

interface BaseTextFieldProps extends Omit<TextFieldProps, 'onChange' | 'onBlur' | 'onFocus'> {
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  onFocus?: (value: string) => void;
}

export default function BaseTextField({
  onChange,
  onBlur,
  onFocus,
  variant = 'outlined',
  size = 'small',
  fullWidth = true,
  ...rest
}: BaseTextFieldProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    onBlur?.(e.target.value);
  };

  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    onFocus?.(e.target.value);
  };

  return (
    <TextField
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      onChange={handleChange}
      onBlur={handleBlur}
      onFocus={handleFocus}
      {...rest}
    />
  );
}
