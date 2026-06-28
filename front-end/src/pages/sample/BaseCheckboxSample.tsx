import { Box, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseCheckbox from '../../components/BaseCheckbox';

const GROUP_OPTIONS = ['React', 'TypeScript', 'MUI', 'Node.js'];

export default function BaseCheckboxSample() {
  const [log, setLog] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [groupChecked, setGroupChecked] = useState<Record<string, boolean>>({});

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleChange = (value: boolean) => {
    addLog(`onChange → ${value}`);
    setChecked(value);
  };

  const handleGroupChange = (label: string) => (value: boolean) => {
    addLog(`onChange [${label}] → ${value}`);
    setGroupChecked((prev) => ({ ...prev, [label]: value }));
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseCheckbox Sample
      </Typography>

      <Section title="onChange — 단일 체크박스">
        <BaseCheckbox checked={checked} onChange={handleChange} label="동의합니다" />
      </Section>

      <Section title="onChange — 그룹 체크박스">
        {GROUP_OPTIONS.map((opt) => (
          <BaseCheckbox
            key={opt}
            checked={!!groupChecked[opt]}
            onChange={handleGroupChange(opt)}
            label={opt}
          />
        ))}
      </Section>

      <Section title="disabled — 이벤트 차단">
        <BaseCheckbox checked={true} onChange={handleChange} label="비활성화 (체크됨)" disabled />
        <BaseCheckbox checked={false} onChange={handleChange} label="비활성화 (미체크)" disabled />
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>체크박스를 클릭하면 이벤트가 여기에 표시됩니다.</Typography>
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
      <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>{children}</Stack>
    </Box>
  );
}
