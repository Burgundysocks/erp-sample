import { TextField } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';

interface BaseDatePickerProps {
  value?: string | null;
  onChange: (date: string | null) => void;
  label?: string;
  disabled?: boolean;
  minDate?: string;
  maxDate?: string;
  fullWidth?: boolean;
}

export default function BaseDatePicker({
  value,
  onChange,
  label,
  disabled,
  minDate,
  maxDate,
  fullWidth = true,
}: BaseDatePickerProps) {
  const dayjsValue = value ? dayjs(value) : null;
  const dayjsMin = minDate ? dayjs(minDate) : undefined;
  const dayjsMax = maxDate ? dayjs(maxDate) : undefined;

  const handleChange = (newValue: Dayjs | null) => {
    onChange(newValue ? newValue.format('YYYY-MM-DD') : null);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label={label}
        value={dayjsValue}
        onChange={handleChange}
        disabled={disabled}
        minDate={dayjsMin}
        maxDate={dayjsMax}
        slots={{ textField: TextField }}
        slotProps={{
          textField: {
            size: 'small',
            fullWidth,
          },
        }}
      />
    </LocalizationProvider>
  );
}
