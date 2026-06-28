import { Box, Button, Typography } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import { ChangeEvent, useRef } from 'react';

interface BaseFileUploadProps {
  onFileChange: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  label?: string;
}

export default function BaseFileUpload({
  onFileChange,
  accept,
  multiple = false,
  disabled,
  label = '파일 선택',
}: BaseFileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    if (!disabled) inputRef.current?.click();
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length > 0) {
      onFileChange(files);
    }
    e.target.value = '';
  };

  return (
    <Box sx={{ display: 'inline-flex', flexDirection: 'column', gap: 1 }}>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleChange}
        style={{ display: 'none' }}
      />
      <Button
        variant="outlined"
        startIcon={<UploadFileIcon />}
        onClick={handleClick}
        disabled={disabled}
      >
        {label}
      </Button>
      {accept && (
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          허용 형식: {accept}
        </Typography>
      )}
    </Box>
  );
}
