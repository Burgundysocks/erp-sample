import { Autocomplete, TextField } from '@mui/material';

interface OptionType {
  label: string;
  value: string;
}

interface BaseAutocompleteProps {
  options: OptionType[];
  value?: string | null;
  onSelect: (value: string | null) => void;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  size?: 'small' | 'medium';
}

export default function BaseAutocomplete({
  options,
  value,
  onSelect,
  label,
  placeholder,
  disabled,
  fullWidth = true,
  size = 'small',
}: BaseAutocompleteProps) {
  const selectedOption = options.find((o) => o.value === value) ?? null;

  return (
    <Autocomplete
      options={options}
      value={selectedOption}
      onChange={(_e, newValue) => {
        onSelect(newValue ? newValue.value : null);
      }}
      getOptionLabel={(opt) => opt.label}
      isOptionEqualToValue={(opt, val) => opt.value === val.value}
      disabled={disabled}
      fullWidth={fullWidth}
      size={size}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder={placeholder}
        />
      )}
    />
  );
}
