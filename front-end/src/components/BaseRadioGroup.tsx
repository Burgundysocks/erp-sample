import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
} from '@mui/material';
import { ChangeEvent } from 'react';

interface BaseRadioGroupProps {
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  row?: boolean;
  disabled?: boolean;
}

export default function BaseRadioGroup({
  options,
  value,
  onChange,
  label,
  row = false,
  disabled,
}: BaseRadioGroupProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <FormControl disabled={disabled}>
      {label && <FormLabel>{label}</FormLabel>}
      <RadioGroup value={value} onChange={handleChange} row={row}>
        {options.map((opt) => (
          <FormControlLabel
            key={opt.value}
            value={opt.value}
            control={<Radio />}
            label={opt.label}
          />
        ))}
      </RadioGroup>
    </FormControl>
  );
}
