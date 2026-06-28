import { Box, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseTextField from '../../components/BaseTextField';

export default function BaseTextFieldSample() {
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleChange = (value: string) => {
    addLog(`onChange → "${value}"`);
  };

  const handleBlur = (value: string) => {
    addLog(`onBlur → "${value}"`);
  };

  const handleFocus = (value: string) => {
    addLog(`onFocus → "${value}"`);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseTextField Sample
      </Typography>

      <Section title="onChange — 입력할 때마다 값 반환">
        <BaseTextField
          label="기본 입력"
          placeholder="입력해보세요"
          onChange={handleChange}
        />
      </Section>

      <Section title="onFocus / onBlur">
        <BaseTextField
          label="포커스 / 블러"
          placeholder="클릭 후 다른 곳 클릭"
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
      </Section>

      <Section title="onChange + onBlur 동시">
        <BaseTextField
          label="복합 이벤트"
          placeholder="입력 후 포커스 아웃"
          onChange={handleChange}
          onBlur={handleBlur}
        />
      </Section>

      <Section title="error 상태">
        <BaseTextField
          label="에러 필드"
          error
          helperText="이 항목은 필수입니다."
          onChange={handleChange}
        />
      </Section>

      <Section title="disabled — 이벤트 차단">
        <BaseTextField
          label="비활성화"
          disabled
          value="수정 불가"
          onChange={handleChange}
        />
      </Section>

      <Section title="multiline">
        <BaseTextField
          label="여러 줄 입력"
          multiline
          rows={3}
          placeholder="긴 텍스트를 입력하세요"
          onChange={handleChange}
        />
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
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
        {title}
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <Stack spacing={2} sx={{ maxWidth: 400 }}>
        {children}
      </Stack>
    </Box>
  );
}
