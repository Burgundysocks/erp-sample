import { Box, Divider, Typography } from '@mui/material';
import { useState } from 'react';
import BasePagination from '../../components/BasePagination';

export default function BasePaginationSample() {
  const [log, setLog] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const total = 235;

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleChange = (newPage: number, newPageSize: number) => {
    addLog(`onChange → page:${newPage}, pageSize:${newPageSize}`);
    setPage(newPage);
    setPageSize(newPageSize);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BasePagination Sample
      </Typography>

      <Section title="onChange — 페이지 변경 / 페이지 크기 변경">
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
          총 {total}건, 현재 {page}페이지 (페이지당 {pageSize}건)
        </Typography>
        <BasePagination
          total={total}
          page={page}
          pageSize={pageSize}
          onChange={handleChange}
        />
      </Section>

      <Section title="pageSizeOptions 커스터마이징 [5, 10, 25, 100]">
        <BasePagination
          total={500}
          page={1}
          pageSize={25}
          pageSizeOptions={[5, 10, 25, 100]}
          onChange={(p, ps) => addLog(`onChange (custom) → page:${p}, pageSize:${ps}`)}
        />
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>페이지를 변경하면 이벤트가 여기에 표시됩니다.</Typography>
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
