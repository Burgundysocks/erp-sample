import { Checkbox, FormControlLabel } from '@mui/material';
import { ChangeEvent } from 'react';

interface BaseCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

export default function BaseCheckbox({
  checked,
  onChange,
  label,
  disabled,
}: BaseCheckboxProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.checked);
  };

  if (label) {
    return (
      <FormControlLabel
        control={<Checkbox checked={checked} onChange={handleChange} disabled={disabled} />}
        label={label}
        disabled={disabled}
      />
    );
  }

  return <Checkbox checked={checked} onChange={handleChange} disabled={disabled} />;
}
