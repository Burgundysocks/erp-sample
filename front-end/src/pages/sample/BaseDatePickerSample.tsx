import { Box, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseDatePicker from '../../components/BaseDatePicker';

export default function BaseDatePickerSample() {
  const [log, setLog] = useState<string[]>([]);
  const [date1, setDate1] = useState<string | null>(null);
  const [date2, setDate2] = useState<string | null>('2026-06-28');

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleChange = (date: string | null) => {
    addLog(`onChange → ${date ?? 'null'}`);
    setDate1(date);
  };

  const handleChange2 = (date: string | null) => {
    addLog(`onChange (범위제한) → ${date ?? 'null'}`);
    setDate2(date);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseDatePicker Sample
      </Typography>

      <Section title="onChange — 기본 날짜 선택">
        <BaseDatePicker value={date1} onChange={handleChange} label="날짜 선택" />
      </Section>

      <Section title="minDate / maxDate — 범위 제한">
        <BaseDatePicker
          value={date2}
          onChange={handleChange2}
          label="범위 제한 날짜"
          minDate="2026-01-01"
          maxDate="2026-12-31"
        />
      </Section>

      <Section title="disabled — 이벤트 차단">
        <BaseDatePicker
          value="2026-06-28"
          onChange={handleChange}
          label="비활성화"
          disabled
        />
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>날짜를 선택하면 이벤트가 여기에 표시됩니다.</Typography>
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
