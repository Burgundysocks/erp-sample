import { FormControlLabel, Switch } from '@mui/material';
import { ChangeEvent } from 'react';

interface BaseSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  color?: 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' | 'default';
}

export default function BaseSwitch({
  checked,
  onChange,
  label,
  disabled,
  color = 'primary',
}: BaseSwitchProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.checked);
  };

  const switchEl = (
    <Switch checked={checked} onChange={handleChange} disabled={disabled} color={color} />
  );

  if (label) {
    return (
      <FormControlLabel control={switchEl} label={label} disabled={disabled} />
    );
  }

  return switchEl;
}
