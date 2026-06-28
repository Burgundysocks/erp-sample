import { Box, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseSwitch from '../../components/BaseSwitch';

export default function BaseSwitchSample() {
  const [log, setLog] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleChange = (value: boolean) => {
    addLog(`onChange → ${value}`);
    setChecked(value);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseSwitch Sample
      </Typography>

      <Section title="onChange — 기본 스위치">
        <BaseSwitch checked={checked} onChange={handleChange} label={checked ? '켜짐' : '꺼짐'} />
      </Section>

      <Section title="colors — 다양한 색상">
        <BaseSwitch checked={true} onChange={handleChange} label="primary" color="primary" />
        <BaseSwitch checked={true} onChange={handleChange} label="secondary" color="secondary" />
        <BaseSwitch checked={true} onChange={handleChange} label="success" color="success" />
        <BaseSwitch checked={true} onChange={handleChange} label="warning" color="warning" />
        <BaseSwitch checked={true} onChange={handleChange} label="error" color="error" />
      </Section>

      <Section title="disabled — 이벤트 차단">
        <BaseSwitch checked={true} onChange={handleChange} label="비활성화 (켜짐)" disabled />
        <BaseSwitch checked={false} onChange={handleChange} label="비활성화 (꺼짐)" disabled />
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>스위치를 클릭하면 이벤트가 여기에 표시됩니다.</Typography>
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
      <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap' }}>{children}</Stack>
    </Box>
  );
}
