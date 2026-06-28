import { Box, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseAutocomplete from '../../components/BaseAutocomplete';

const OPTIONS = [
  { label: '서울', value: 'seoul' },
  { label: '부산', value: 'busan' },
  { label: '대구', value: 'daegu' },
  { label: '인천', value: 'incheon' },
  { label: '광주', value: 'gwangju' },
  { label: '대전', value: 'daejeon' },
];

export default function BaseAutocompleteSample() {
  const [log, setLog] = useState<string[]>([]);
  const [value, setValue] = useState<string | null>(null);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleSelect = (val: string | null) => {
    addLog(`onSelect → ${val === null ? 'null' : `"${val}"`}`);
    setValue(val);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseAutocomplete Sample
      </Typography>

      <Section title="onSelect — 기본 자동완성">
        <BaseAutocomplete
          options={OPTIONS}
          value={value}
          onSelect={handleSelect}
          label="도시 검색"
          placeholder="입력 또는 선택"
        />
      </Section>

      <Section title="disabled — 이벤트 차단">
        <BaseAutocomplete
          options={OPTIONS}
          value="seoul"
          onSelect={handleSelect}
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
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>선택하면 이벤트가 여기에 표시됩니다.</Typography>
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
