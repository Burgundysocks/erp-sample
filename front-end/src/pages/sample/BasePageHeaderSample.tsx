import { Box, Button, Divider, Typography } from '@mui/material';
import { useState } from 'react';
import BasePageHeader from '../../components/BasePageHeader';

export default function BasePageHeaderSample() {
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleBack = () => {
    addLog('onBack → 뒤로가기 클릭');
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BasePageHeader Sample
      </Typography>

      <Section title="title만">
        <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1, p: 2 }}>
          <BasePageHeader title="페이지 제목" />
        </Box>
      </Section>

      <Section title="title + subtitle">
        <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1, p: 2 }}>
          <BasePageHeader title="사용자 관리" subtitle="시스템에 등록된 사용자를 관리합니다." />
        </Box>
      </Section>

      <Section title="title + subtitle + actions">
        <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1, p: 2 }}>
          <BasePageHeader
            title="게시물 목록"
            subtitle="총 42개의 게시물이 있습니다."
            actions={
              <>
                <Button variant="outlined" size="small" onClick={() => addLog('onClick → 내보내기')}>내보내기</Button>
                <Button variant="contained" size="small" onClick={() => addLog('onClick → 새 게시물')}>새 게시물</Button>
              </>
            }
          />
        </Box>
      </Section>

      <Section title="onBack — 뒤로가기 버튼">
        <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1, p: 2 }}>
          <BasePageHeader
            title="게시물 상세"
            subtitle="작성자: 홍길동"
            onBack={handleBack}
            actions={
              <Button variant="outlined" size="small" color="error" onClick={() => addLog('onClick → 삭제')}>삭제</Button>
            }
          />
        </Box>
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>버튼을 클릭하면 이벤트가 여기에 표시됩니다.</Typography>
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
