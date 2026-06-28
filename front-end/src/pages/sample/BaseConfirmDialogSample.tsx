import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseConfirmDialog from '../../components/BaseConfirmDialog';

type Severity = 'warning' | 'error' | 'info';

export default function BaseConfirmDialogSample() {
  const [log, setLog] = useState<string[]>([]);
  const [openSeverity, setOpenSeverity] = useState<Severity | null>(null);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleConfirm = () => {
    addLog(`onConfirm → 확인 (severity: ${openSeverity})`);
    setOpenSeverity(null);
  };

  const handleCancel = () => {
    addLog(`onCancel → 취소 (severity: ${openSeverity})`);
    setOpenSeverity(null);
  };

  // ─────────────────────────────────────────────────────────

  const severityLabels: Record<Severity, string> = {
    warning: '경고',
    error: '오류',
    info: '정보',
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseConfirmDialog Sample
      </Typography>

      <Section title="onConfirm + onCancel — 다양한 severity">
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
          {(['warning', 'error', 'info'] as const).map((s) => (
            <Button
              key={s}
              variant="outlined"
              color={s === 'error' ? 'error' : s === 'warning' ? 'warning' : 'info'}
              onClick={() => { setOpenSeverity(s); addLog(`다이얼로그 열기 severity=${s}`); }}
            >
              {severityLabels[s]} 다이얼로그
            </Button>
          ))}
        </Stack>

        {openSeverity && (
          <BaseConfirmDialog
            open={!!openSeverity}
            message={`${severityLabels[openSeverity]} 확인`}
            description={`severity="${openSeverity}" 상태의 확인 다이얼로그입니다. 계속 진행하시겠습니까?`}
            severity={openSeverity}
            onConfirm={handleConfirm}
            onCancel={handleCancel}
          />
        )}
      </Section>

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
