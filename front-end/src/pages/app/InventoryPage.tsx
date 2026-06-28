import { Box, Typography } from '@mui/material';

export default function InventoryPage() {
  return (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
        Inventory
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Inventory 페이지 컨텐츠가 여기에 표시됩니다.
      </Typography>
    </Box>
  );
}
