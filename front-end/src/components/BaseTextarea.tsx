import { Box, TextField, Typography } from '@mui/material';
import { ChangeEvent, FocusEvent } from 'react';

interface BaseTextareaProps {
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: (value: string) => void;
  rows?: number;
  maxLength?: number;
  placeholder?: string;
  label?: string;
  disabled?: boolean;
  error?: boolean;
  helperText?: string;
  fullWidth?: boolean;
}

export default function BaseTextarea({
  value,
  onChange,
  onBlur,
  rows = 4,
  maxLength,
  placeholder,
  label,
  disabled,
  error,
  helperText,
  fullWidth = true,
}: BaseTextareaProps) {
  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const newVal = maxLength ? e.target.value.slice(0, maxLength) : e.target.value;
    onChange?.(newVal);
  };

  const handleBlur = (e: FocusEvent<HTMLTextAreaElement>) => {
    onBlur?.(e.target.value);
  };

  const charCount = value?.length ?? 0;

  return (
    <Box sx={{ width: fullWidth ? '100%' : undefined }}>
      <TextField
        multiline
        rows={rows}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        label={label}
        disabled={disabled}
        error={error}
        helperText={helperText}
        fullWidth={fullWidth}
        size="small"
        slotProps={{
          htmlInput: { maxLength },
        }}
      />
      {maxLength && (
        <Typography
          variant="caption"
          sx={{ display: 'block', textAlign: 'right', color: charCount >= maxLength ? 'error.main' : 'text.secondary', mt: 0.5 }}
        >
          {charCount} / {maxLength}
        </Typography>
      )}
    </Box>
  );
}
