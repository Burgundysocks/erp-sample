import { Box, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseRadioGroup from '../../components/BaseRadioGroup';

const OPTIONS = [
  { label: '남성', value: 'male' },
  { label: '여성', value: 'female' },
  { label: '기타', value: 'other' },
];

export default function BaseRadioGroupSample() {
  const [log, setLog] = useState<string[]>([]);
  const [value1, setValue1] = useState('male');
  const [value2, setValue2] = useState('male');

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleChange = (value: string) => {
    addLog(`onChange → "${value}"`);
    setValue1(value);
  };

  const handleChangeRow = (value: string) => {
    addLog(`onChange (row) → "${value}"`);
    setValue2(value);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseRadioGroup Sample
      </Typography>

      <Section title="onChange — 세로 배치 (기본)">
        <BaseRadioGroup options={OPTIONS} value={value1} onChange={handleChange} label="성별" />
      </Section>

      <Section title="onChange — 가로 배치 (row)">
        <BaseRadioGroup options={OPTIONS} value={value2} onChange={handleChangeRow} label="성별" row />
      </Section>

      <Section title="disabled — 이벤트 차단">
        <BaseRadioGroup options={OPTIONS} value="female" onChange={handleChange} label="비활성화" disabled />
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>라디오를 선택하면 이벤트가 여기에 표시됩니다.</Typography>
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
      <Stack spacing={2}>{children}</Stack>
    </Box>
  );
}
