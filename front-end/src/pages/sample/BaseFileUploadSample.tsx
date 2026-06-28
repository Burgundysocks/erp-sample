import { Box, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseFileUpload from '../../components/BaseFileUpload';

export default function BaseFileUploadSample() {
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleFileChange = (files: File[]) => {
    files.forEach((f) => {
      const size = f.size < 1024
        ? `${f.size}B`
        : f.size < 1024 * 1024
        ? `${(f.size / 1024).toFixed(1)}KB`
        : `${(f.size / (1024 * 1024)).toFixed(1)}MB`;
      addLog(`onFileChange → "${f.name}" (${size})`);
    });
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseFileUpload Sample
      </Typography>

      <Section title="단일 파일 선택">
        <BaseFileUpload onFileChange={handleFileChange} label="파일 선택" />
      </Section>

      <Section title="다중 파일 선택 (multiple)">
        <BaseFileUpload onFileChange={handleFileChange} multiple label="여러 파일 선택" />
      </Section>

      <Section title="이미지만 허용 (accept=image/*)">
        <BaseFileUpload onFileChange={handleFileChange} accept="image/*" label="이미지 선택" />
      </Section>

      <Section title="PDF만 허용 (accept=.pdf)">
        <BaseFileUpload onFileChange={handleFileChange} accept=".pdf" label="PDF 선택" />
      </Section>

      <Section title="disabled — 이벤트 차단">
        <BaseFileUpload onFileChange={handleFileChange} disabled label="비활성화" />
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>파일을 선택하면 이벤트가 여기에 표시됩니다.</Typography>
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
