import { Box, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseSelect from '../../components/BaseSelect';

const OPTIONS = [
  { label: '서울', value: 'seoul' },
  { label: '부산', value: 'busan' },
  { label: '대구', value: 'daegu' },
  { label: '인천', value: 'incheon' },
];

export default function BaseSelectSample() {
  const [log, setLog] = useState<string[]>([]);
  const [value1, setValue1] = useState<string | number | ''>('');
  const [value2, setValue2] = useState<string | number | ''>('seoul');

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleChange = (value: string | number) => {
    addLog(`onChange → "${value}"`);
    setValue1(value);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseSelect Sample
      </Typography>

      <Section title="onChange — 선택 시 값 반환">
        <BaseSelect
          options={OPTIONS}
          value={value1}
          onChange={handleChange}
          label="도시 선택"
          placeholder="선택하세요"
        />
      </Section>

      <Section title="기본값 설정">
        <BaseSelect
          options={OPTIONS}
          value={value2}
          onChange={(v) => { setValue2(v); addLog(`onChange (기본값) → "${v}"`); }}
          label="도시"
        />
      </Section>

      <Section title="error 상태">
        <BaseSelect
          options={OPTIONS}
          value=""
          onChange={handleChange}
          label="에러 필드"
          error
          helperText="필수 선택 항목입니다."
        />
      </Section>

      <Section title="disabled — 이벤트 차단">
        <BaseSelect
          options={OPTIONS}
          value="seoul"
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
