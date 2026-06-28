import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import BaseProgressBar from '../../components/BaseProgressBar';

export default function BaseProgressBarSample() {
  const [log, setLog] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [running, setRunning] = useState(false);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  useEffect(() => {
    if (!running) return;
    if (progress >= 100) {
      setRunning(false);
      addLog('진행 완료 (100%)');
      return;
    }
    const timer = setTimeout(() => {
      setProgress((p) => {
        const next = Math.min(p + 10, 100);
        addLog(`progress → ${next}%`);
        return next;
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [running, progress]);

  const startSimulation = () => {
    setProgress(0);
    setRunning(true);
    addLog('진행 시뮬레이션 시작');
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseProgressBar Sample
      </Typography>

      <Section title="determinate — 값 지정">
        <BaseProgressBar value={30} />
        <BaseProgressBar value={60} color="success" />
        <BaseProgressBar value={80} color="warning" />
        <BaseProgressBar value={95} color="error" />
      </Section>

      <Section title="showLabel — 라벨 표시">
        <BaseProgressBar value={42} showLabel />
        <BaseProgressBar value={75} color="success" showLabel />
      </Section>

      <Section title="indeterminate — 값 없음">
        <BaseProgressBar />
        <BaseProgressBar color="secondary" />
      </Section>

      <Section title="circular variant">
        <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
          <BaseProgressBar variant="circular" value={30} />
          <BaseProgressBar variant="circular" value={65} color="success" size={60} />
          <BaseProgressBar variant="circular" showLabel value={88} size={80} />
          <BaseProgressBar variant="circular" />
        </Stack>
      </Section>

      <Section title="진행 시뮬레이션">
        <Stack spacing={2}>
          <Button variant="outlined" size="small" onClick={startSimulation} disabled={running} sx={{ alignSelf: 'flex-start' }}>
            {running ? '진행 중...' : '시뮬레이션 시작'}
          </Button>
          <BaseProgressBar value={progress} showLabel color="primary" />
          <Stack direction="row" spacing={3}>
            <BaseProgressBar variant="circular" value={progress} showLabel size={60} />
          </Stack>
        </Stack>
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>시뮬레이션을 시작하면 이벤트가 여기에 표시됩니다.</Typography>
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
      <Stack spacing={2} sx={{ maxWidth: 400 }}>{children}</Stack>
    </Box>
  );
}
