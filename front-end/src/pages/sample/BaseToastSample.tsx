import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseToast from '../../components/BaseToast';

type Severity = 'success' | 'warning' | 'error' | 'info';

export default function BaseToastSample() {
  const [log, setLog] = useState<string[]>([]);
  const [toast, setToast] = useState<{ open: boolean; message: string; severity: Severity }>({
    open: false,
    message: '',
    severity: 'info',
  });

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const showToast = (message: string, severity: Severity) => {
    addLog(`토스트 표시 → "${message}" (${severity})`);
    setToast({ open: true, message, severity });
  };

  const handleClose = () => {
    addLog('onClose → 토스트 닫힘');
    setToast((prev) => ({ ...prev, open: false }));
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseToast Sample
      </Typography>

      <Section title="severity — 다양한 유형 트리거">
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
          <Button variant="contained" color="success" onClick={() => showToast('저장되었습니다!', 'success')}>
            성공
          </Button>
          <Button variant="contained" color="error" onClick={() => showToast('오류가 발생했습니다.', 'error')}>
            오류
          </Button>
          <Button variant="contained" color="warning" onClick={() => showToast('주의가 필요합니다.', 'warning')}>
            경고
          </Button>
          <Button variant="contained" color="info" onClick={() => showToast('새로운 메시지가 있습니다.', 'info')}>
            정보
          </Button>
        </Stack>
      </Section>

      <Section title="auto-close — 자동 닫힘 (3초)">
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" onClick={() => showToast('3초 후 자동으로 닫힙니다', 'info')}>
            자동 닫힘 토스트
          </Button>
        </Stack>
      </Section>

      <BaseToast
        open={toast.open}
        message={toast.message}
        severity={toast.severity}
        duration={3000}
        onClose={handleClose}
      />

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>버튼을 클릭하면 이벤트가 여기에 표시됩니다.</Typography>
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
