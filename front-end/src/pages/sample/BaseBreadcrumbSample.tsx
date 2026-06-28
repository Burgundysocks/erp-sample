import { Box, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseBreadcrumb from '../../components/BaseBreadcrumb';

export default function BaseBreadcrumbSample() {
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleNavigate = (path: string) => {
    addLog(`onNavigate → "${path}"`);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseBreadcrumb Sample
      </Typography>

      <Section title="onNavigate — 클릭 가능한 브레드크럼">
        <Stack spacing={3}>
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', mb: 1, display: 'block' }}>깊이 2</Typography>
            <BaseBreadcrumb
              items={[{ label: '홈', path: '/' }, { label: '게시판' }]}
              onNavigate={handleNavigate}
            />
          </Box>
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', mb: 1, display: 'block' }}>깊이 3</Typography>
            <BaseBreadcrumb
              items={[
                { label: '홈', path: '/' },
                { label: '게시판', path: '/board' },
                { label: '글 상세' },
              ]}
              onNavigate={handleNavigate}
            />
          </Box>
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', mb: 1, display: 'block' }}>깊이 4</Typography>
            <BaseBreadcrumb
              items={[
                { label: '홈', path: '/' },
                { label: '관리', path: '/admin' },
                { label: '사용자', path: '/admin/users' },
                { label: '홍길동 상세' },
              ]}
              onNavigate={handleNavigate}
            />
          </Box>
          <Box>
            <Typography variant="caption" sx={{ color: 'text.secondary', mb: 1, display: 'block' }}>path 없는 항목 (클릭 불가)</Typography>
            <BaseBreadcrumb
              items={[
                { label: '홈', path: '/' },
                { label: '경유지' },
                { label: '현재 페이지' },
              ]}
              onNavigate={handleNavigate}
            />
          </Box>
        </Stack>
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>브레드크럼을 클릭하면 이벤트가 여기에 표시됩니다.</Typography>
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
      {children}
    </Box>
  );
}
