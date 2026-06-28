import DeleteIcon from '@mui/icons-material/Delete';
import SaveIcon from '@mui/icons-material/Save';
import SendIcon from '@mui/icons-material/Send';
import { Box, Divider, Stack, Typography } from '@mui/material';
import { MouseEvent, useState } from 'react';
import BaseButton from '../../components/BaseButton';

export default function BaseButtonSample() {
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    addLog(`onClick 발생 — target: ${(e.target as HTMLElement).tagName}`);
  };

  const [loading, setLoading] = useState(false);
  const handleAsyncClick = (_e: MouseEvent<HTMLButtonElement>) => {
    setLoading(true);
    addLog('onClick → 비동기 작업 시작');
    setTimeout(() => {
      setLoading(false);
      addLog('비동기 작업 완료');
    }, 2000);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseButton Sample
      </Typography>

      <Section title="onClick">
        <BaseButton onClick={handleClick}>기본 클릭</BaseButton>
        <BaseButton variant="outlined" onClick={handleClick}>Outlined 클릭</BaseButton>
        <BaseButton variant="text" onClick={handleClick}>Text 클릭</BaseButton>
      </Section>

      <Section title="onClick (with Icon)">
        <BaseButton startIcon={<SaveIcon />} onClick={handleClick}>저장</BaseButton>
        <BaseButton startIcon={<SendIcon />} variant="outlined" onClick={handleClick}>전송</BaseButton>
        <BaseButton startIcon={<DeleteIcon />} color="error" variant="outlined" onClick={handleClick}>삭제</BaseButton>
      </Section>

      <Section title="onClick 차단 — disabled">
        <BaseButton disabled onClick={handleClick}>클릭 안 됨</BaseButton>
      </Section>

      <Section title="onClick 차단 — loading (클릭하면 2초 로딩)">
        <BaseButton loading={loading} onClick={handleAsyncClick}>
          {loading ? '처리 중...' : '비동기 작업'}
        </BaseButton>
        <BaseButton loading={loading} variant="outlined" onClick={handleAsyncClick}>
          {loading ? '처리 중...' : '비동기 작업 (Outlined)'}
        </BaseButton>
      </Section>

      {/* 이벤트 로그 */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box
          sx={{
            bgcolor: 'grey.900',
            color: 'grey.100',
            borderRadius: 1,
            p: 2,
            minHeight: 120,
            fontFamily: 'monospace',
            fontSize: 13,
          }}
        >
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
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
        {title}
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
        {children}
      </Stack>
    </Box>
  );
}
