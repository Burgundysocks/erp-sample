import InfoIcon from '@mui/icons-material/Info';
import { Box, Button, Divider, IconButton, Stack, Typography } from '@mui/material';
import BaseTooltip from '../../components/BaseTooltip';

export default function BaseTooltipSample() {
  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseTooltip Sample
      </Typography>

      <Section title="placement — 다양한 위치">
        <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap' }}>
          {(['top', 'bottom', 'left', 'right', 'top-start', 'top-end', 'bottom-start', 'bottom-end'] as const).map((p) => (
            <BaseTooltip key={p} title={`placement: ${p}`} placement={p}>
              <Button variant="outlined" size="small">{p}</Button>
            </BaseTooltip>
          ))}
        </Stack>
      </Section>

      <Section title="arrow — 화살표 표시">
        <Stack direction="row" spacing={2}>
          <BaseTooltip title="화살표 있음" arrow={true}>
            <Button variant="contained" size="small">arrow=true</Button>
          </BaseTooltip>
          <BaseTooltip title="화살표 없음" arrow={false}>
            <Button variant="outlined" size="small">arrow=false</Button>
          </BaseTooltip>
        </Stack>
      </Section>

      <Section title="delay — 지연 시간">
        <Stack direction="row" spacing={2}>
          <BaseTooltip title="즉시 표시 (0ms)" delay={0}>
            <Button variant="outlined" size="small">delay=0ms</Button>
          </BaseTooltip>
          <BaseTooltip title="300ms 후 표시" delay={300}>
            <Button variant="outlined" size="small">delay=300ms</Button>
          </BaseTooltip>
          <BaseTooltip title="1초 후 표시" delay={1000}>
            <Button variant="outlined" size="small">delay=1000ms</Button>
          </BaseTooltip>
        </Stack>
      </Section>

      <Section title="아이콘 자식 요소">
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <BaseTooltip title="알림 정보입니다" placement="right">
            <IconButton size="small">
              <InfoIcon color="info" />
            </IconButton>
          </BaseTooltip>
          <BaseTooltip title={<Typography variant="body2">리치 텍스트 툴팁<br />여러 줄 가능</Typography>} placement="right">
            <Button size="small" variant="text">리치 텍스트 툴팁</Button>
          </BaseTooltip>
        </Stack>
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          * 툴팁 이벤트는 별도 로그 없이 마우스 호버로 확인합니다.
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
