import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  SelectChangeEvent,
  Typography,
} from '@mui/material';

interface BasePaginationProps {
  total: number;
  page: number;
  pageSize: number;
  pageSizeOptions?: number[];
  onChange: (page: number, pageSize: number) => void;
}

export default function BasePagination({
  total,
  page,
  pageSize,
  pageSizeOptions = [10, 20, 50],
  onChange,
}: BasePaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const handlePageChange = (_: React.ChangeEvent<unknown>, newPage: number) => {
    onChange(newPage, pageSize);
  };

  const handlePageSizeChange = (e: SelectChangeEvent<number>) => {
    onChange(1, Number(e.target.value));
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
      <Pagination
        count={totalPages}
        page={page}
        onChange={handlePageChange}
        color="primary"
        size="small"
      />
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          페이지당
        </Typography>
        <FormControl size="small" sx={{ minWidth: 72 }}>
          <InputLabel>rows</InputLabel>
          <Select<number> value={pageSize} label="rows" onChange={handlePageSizeChange}>
            {pageSizeOptions.map((opt) => (
              <MenuItem key={opt} value={opt}>
                {opt}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          / 총 {total}건
        </Typography>
      </Box>
    </Box>
  );
}
