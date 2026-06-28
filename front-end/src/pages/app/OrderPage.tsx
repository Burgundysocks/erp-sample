import { Box, Typography } from '@mui/material';

export default function OrderPage() {
  return (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
        Order
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Order 페이지 컨텐츠가 여기에 표시됩니다.
      </Typography>
    </Box>
  );
}
