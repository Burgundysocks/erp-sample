import { Box, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseTextarea from '../../components/BaseTextarea';

export default function BaseTextareaSample() {
  const [log, setLog] = useState<string[]>([]);
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleChange = (value: string) => {
    addLog(`onChange → "${value.slice(0, 20)}${value.length > 20 ? '...' : ''}"`);
    setValue1(value);
  };

  const handleBlur = (value: string) => {
    addLog(`onBlur → "${value.slice(0, 20)}${value.length > 20 ? '...' : ''}"`);
  };

  const handleChange2 = (value: string) => {
    setValue2(value);
    addLog(`onChange (maxLength) → ${value.length}자`);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseTextarea Sample
      </Typography>

      <Section title="onChange — 기본 textarea">
        <BaseTextarea
          value={value1}
          onChange={handleChange}
          onBlur={handleBlur}
          label="내용 입력"
          placeholder="텍스트를 입력하세요"
          rows={4}
        />
      </Section>

      <Section title="maxLength — 글자 수 제한 (100자)">
        <BaseTextarea
          value={value2}
          onChange={handleChange2}
          label="소개"
          placeholder="100자 이내로 입력하세요"
          maxLength={100}
          rows={3}
        />
      </Section>

      <Section title="error 상태">
        <BaseTextarea
          label="에러 필드"
          error
          helperText="필수 입력 항목입니다."
          rows={3}
        />
      </Section>

      <Section title="disabled — 이벤트 차단">
        <BaseTextarea
          value="수정할 수 없는 내용입니다."
          label="비활성화"
          disabled
          rows={3}
        />
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>입력하면 이벤트가 여기에 표시됩니다.</Typography>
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
      <Stack spacing={2} sx={{ maxWidth: 500 }}>{children}</Stack>
    </Box>
  );
}
