import { Box, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseAlert from '../../components/BaseAlert';

export default function BaseAlertSample() {
  const [log, setLog] = useState<string[]>([]);
  const [closedAlerts, setClosedAlerts] = useState<string[]>([]);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleClose = (id: string) => {
    addLog(`onClose → "${id}" 알림 닫힘`);
    setClosedAlerts((prev) => [...prev, id]);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseAlert Sample
      </Typography>

      <Section title="severity — 모든 유형">
        <Stack spacing={1}>
          <BaseAlert severity="success">성공적으로 저장되었습니다.</BaseAlert>
          <BaseAlert severity="info">새로운 업데이트가 있습니다.</BaseAlert>
          <BaseAlert severity="warning">저장하지 않은 변경사항이 있습니다.</BaseAlert>
          <BaseAlert severity="error">오류가 발생했습니다.</BaseAlert>
        </Stack>
      </Section>

      <Section title="title — 제목 포함">
        <Stack spacing={1}>
          <BaseAlert severity="success" title="저장 완료">변경사항이 성공적으로 저장되었습니다.</BaseAlert>
          <BaseAlert severity="error" title="네트워크 오류">서버에 연결할 수 없습니다. 잠시 후 다시 시도하세요.</BaseAlert>
        </Stack>
      </Section>

      <Section title="variant — 다양한 스타일">
        <Stack spacing={1}>
          <BaseAlert severity="info" variant="standard">standard 스타일</BaseAlert>
          <BaseAlert severity="info" variant="filled">filled 스타일</BaseAlert>
          <BaseAlert severity="info" variant="outlined">outlined 스타일</BaseAlert>
        </Stack>
      </Section>

      <Section title="onClose — 닫기 가능">
        <Stack spacing={1}>
          {!closedAlerts.includes('a1') && (
            <BaseAlert severity="success" onClose={() => handleClose('a1')}>
              닫기 버튼이 있는 성공 알림
            </BaseAlert>
          )}
          {!closedAlerts.includes('a2') && (
            <BaseAlert severity="warning" title="주의" onClose={() => handleClose('a2')}>
              닫기 버튼이 있는 경고 알림
            </BaseAlert>
          )}
          {closedAlerts.length > 0 && (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              닫힌 알림: {closedAlerts.join(', ')}
            </Typography>
          )}
        </Stack>
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>알림을 닫으면 이벤트가 여기에 표시됩니다.</Typography>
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
