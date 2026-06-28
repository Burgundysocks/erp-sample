import MailIcon from '@mui/icons-material/Mail';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Box, Button, Divider, IconButton, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseBadge from '../../components/BaseBadge';

export default function BaseBadgeSample() {
  const [count, setCount] = useState(5);

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseBadge Sample
      </Typography>

      <Section title="다양한 count 값">
        <Stack direction="row" spacing={3} sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          <BaseBadge count={0}>
            <IconButton><NotificationsIcon /></IconButton>
          </BaseBadge>
          <BaseBadge count={3}>
            <IconButton><NotificationsIcon /></IconButton>
          </BaseBadge>
          <BaseBadge count={99}>
            <IconButton><NotificationsIcon /></IconButton>
          </BaseBadge>
          <BaseBadge count={150}>
            <IconButton><NotificationsIcon /></IconButton>
          </BaseBadge>
          <BaseBadge count={150} max={99}>
            <IconButton><NotificationsIcon /></IconButton>
          </BaseBadge>
        </Stack>
      </Section>

      <Section title="showZero — 0일 때 배지 표시">
        <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
          <Box>
            <Typography variant="caption" sx={{ display: 'block', mb: 1, color: 'text.secondary' }}>showZero=false (기본)</Typography>
            <BaseBadge count={0}>
              <IconButton><MailIcon /></IconButton>
            </BaseBadge>
          </Box>
          <Box>
            <Typography variant="caption" sx={{ display: 'block', mb: 1, color: 'text.secondary' }}>showZero=true</Typography>
            <BaseBadge count={0} showZero>
              <IconButton><MailIcon /></IconButton>
            </BaseBadge>
          </Box>
        </Stack>
      </Section>

      <Section title="colors — 다양한 색상">
        <Stack direction="row" spacing={3} sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          {(['error', 'primary', 'secondary', 'success', 'warning', 'info'] as const).map((color) => (
            <Box key={color}>
              <Typography variant="caption" sx={{ display: 'block', mb: 1, color: 'text.secondary' }}>{color}</Typography>
              <BaseBadge count={5} color={color}>
                <IconButton><NotificationsIcon /></IconButton>
              </BaseBadge>
            </Box>
          ))}
        </Stack>
      </Section>

      <Section title="동적 count 변경">
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <BaseBadge count={count}>
            <IconButton><ShoppingCartIcon /></IconButton>
          </BaseBadge>
          <Button size="small" variant="outlined" onClick={() => setCount((c) => c + 1)}>+1</Button>
          <Button size="small" variant="outlined" onClick={() => setCount((c) => Math.max(0, c - 1))}>-1</Button>
          <Button size="small" onClick={() => setCount(0)}>초기화</Button>
        </Stack>
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          현재 count: {count}
        </Typography>
      </Box>
    </Box>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>{title}</Typography>
      <Divider sx={{ mb: 2 }} />
      {children}
    </Box>
  );
}
