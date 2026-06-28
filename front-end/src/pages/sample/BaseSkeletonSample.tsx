import { Box, Divider, Stack, Typography } from '@mui/material';
import BaseSkeleton from '../../components/BaseSkeleton';

export default function BaseSkeletonSample() {
  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseSkeleton Sample
      </Typography>

      <Section title="text — 텍스트 스켈레톤">
        <BaseSkeleton variant="text" width={300} />
        <BaseSkeleton variant="text" width={200} />
        <BaseSkeleton variant="text" width={250} />
      </Section>

      <Section title="rectangular — 사각형">
        <BaseSkeleton variant="rectangular" width={300} height={100} />
      </Section>

      <Section title="rounded — 둥근 모서리">
        <BaseSkeleton variant="rounded" width={300} height={80} />
      </Section>

      <Section title="circular — 원형">
        <Stack direction="row" spacing={2}>
          <BaseSkeleton variant="circular" width={40} height={40} />
          <BaseSkeleton variant="circular" width={60} height={60} />
          <BaseSkeleton variant="circular" width={80} height={80} />
        </Stack>
      </Section>

      <Section title="count > 1 — 여러 개 반복">
        <BaseSkeleton variant="text" width={300} count={5} />
      </Section>

      <Section title="animation 옵션">
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', mb: 1, display: 'block' }}>animation=wave (기본)</Typography>
            <BaseSkeleton variant="rectangular" width={300} height={60} animation="wave" />
          </Box>
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', mb: 1, display: 'block' }}>animation=pulse</Typography>
            <BaseSkeleton variant="rectangular" width={300} height={60} animation="pulse" />
          </Box>
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', mb: 1, display: 'block' }}>animation=false (정적)</Typography>
            <BaseSkeleton variant="rectangular" width={300} height={60} animation={false} />
          </Box>
        </Box>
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
