import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseSpinner from '../../components/BaseSpinner';

export default function BaseSpinnerSample() {
  const [log, setLog] = useState<string[]>([]);
  const [overlayOpen, setOverlayOpen] = useState(false);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  const showOverlay = () => {
    addLog('overlay → 오버레이 표시 (2초)');
    setOverlayOpen(true);
    setTimeout(() => {
      setOverlayOpen(false);
      addLog('overlay → 오버레이 닫힘');
    }, 2000);
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseSpinner Sample
      </Typography>

      <Section title="인라인 스피너">
        <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
          <BaseSpinner size={24} />
          <BaseSpinner size={40} />
          <BaseSpinner size={60} />
        </Stack>
      </Section>

      <Section title="color — 다양한 색상">
        <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
          <Box sx={{ textAlign: 'center' }}>
            <BaseSpinner color="primary" />
            <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>primary</Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <BaseSpinner color="secondary" />
            <Typography variant="caption" sx={{ display: 'block', mt: 1 }}>secondary</Typography>
          </Box>
        </Stack>
      </Section>

      <Section title="message — 메시지 포함">
        <Stack direction="row" spacing={4} sx={{ alignItems: 'center' }}>
          <BaseSpinner message="로딩 중..." />
          <BaseSpinner message="데이터를 불러오는 중입니다." size={32} />
        </Stack>
      </Section>

      <Section title="overlay — 전체 화면 오버레이">
        <Button variant="contained" onClick={showOverlay} disabled={overlayOpen}>
          {overlayOpen ? '오버레이 표시 중...' : '오버레이 표시 (2초)'}
        </Button>
        {overlayOpen && <BaseSpinner overlay message="처리 중입니다..." />}
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>오버레이 버튼을 클릭하면 이벤트가 여기에 표시됩니다.</Typography>
          ) : (
            log.map((entry, i) => <div key={i}>{entry}</div>)
          )}
        </Box>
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
