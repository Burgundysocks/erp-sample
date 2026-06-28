import { Box, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseChip from '../../components/BaseChip';

export default function BaseChipSample() {
  const [log, setLog] = useState<string[]>([]);
  const [chips, setChips] = useState(['React', 'TypeScript', 'MUI', 'Node.js']);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleClick = (label: string) => {
    addLog(`onClick → "${label}"`);
  };

  const handleDelete = (label: string) => {
    addLog(`onDelete → "${label}"`);
    setChips((prev) => prev.filter((c) => c !== label));
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseChip Sample
      </Typography>

      <Section title="onClick — 클릭 가능한 칩">
        <BaseChip label="React" onClick={handleClick} color="primary" />
        <BaseChip label="TypeScript" onClick={handleClick} color="secondary" />
        <BaseChip label="MUI" onClick={handleClick} color="success" />
      </Section>

      <Section title="onDelete — 삭제 가능한 칩">
        {chips.map((chip) => (
          <BaseChip key={chip} label={chip} onDelete={handleDelete} />
        ))}
        {chips.length === 0 && (
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>모든 칩이 삭제되었습니다.</Typography>
        )}
      </Section>

      <Section title="colors — 다양한 색상">
        {(['default', 'primary', 'secondary', 'error', 'warning', 'info', 'success'] as const).map((color) => (
          <BaseChip key={color} label={color} color={color} onClick={handleClick} />
        ))}
      </Section>

      <Section title="variant — outlined">
        <BaseChip label="Filled" color="primary" onClick={handleClick} />
        <BaseChip label="Outlined" color="primary" variant="outlined" onClick={handleClick} />
      </Section>

      <Section title="sizes">
        <BaseChip label="small" size="small" onClick={handleClick} />
        <BaseChip label="medium" size="medium" onClick={handleClick} />
      </Section>

      <Section title="disabled — 이벤트 차단">
        <BaseChip label="비활성화" disabled onClick={handleClick} />
        <BaseChip label="비활성화 삭제" disabled onDelete={handleDelete} />
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>칩을 클릭하면 이벤트가 여기에 표시됩니다.</Typography>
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
