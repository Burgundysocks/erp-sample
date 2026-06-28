import { Box, Divider, Stack, Typography } from '@mui/material';
import BaseDividerComponent from '../../components/BaseDivider';

export default function BaseDividerSample() {
  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseDivider Sample
      </Typography>

      <Section title="horizontal — 기본 구분선">
        <Stack spacing={2}>
          <Typography>위 내용</Typography>
          <BaseDividerComponent />
          <Typography>아래 내용</Typography>
        </Stack>
      </Section>

      <Section title="label — 텍스트 포함 구분선">
        <Stack spacing={2}>
          <BaseDividerComponent label="또는" />
          <BaseDividerComponent label="2026년 6월" />
        </Stack>
      </Section>

      <Section title="color + thickness — 커스텀 색상/두께">
        <Stack spacing={2}>
          <BaseDividerComponent color="#1976d2" thickness={2} />
          <BaseDividerComponent color="#e91e63" thickness={3} label="섹션 구분" />
          <BaseDividerComponent color="#4caf50" thickness={1} />
        </Stack>
      </Section>

      <Section title="vertical — 세로 구분선">
        <Stack direction="row" spacing={2} sx={{ height: 60, alignItems: 'center' }}>
          <Typography>왼쪽</Typography>
          <BaseDividerComponent orientation="vertical" />
          <Typography>가운데</Typography>
          <BaseDividerComponent orientation="vertical" color="#e91e63" thickness={2} />
          <Typography>오른쪽</Typography>
        </Stack>
      </Section>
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
