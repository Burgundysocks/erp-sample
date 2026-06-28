import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseCard from '../../components/BaseCard';

export default function BaseCardSample() {
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleClick = () => {
    addLog('onClick → 카드 클릭됨');
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseCard Sample
      </Typography>

      <Section title="onClick — 클릭 가능한 카드">
        <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap' }}>
          <Box sx={{ flex: '1 1 280px', minWidth: 0 }}>
            <BaseCard title="클릭 가능한 카드" subTitle="카드를 클릭해보세요" onClick={handleClick} elevation={2}>
              <Typography variant="body2">클릭하면 이벤트가 발생합니다.</Typography>
            </BaseCard>
          </Box>
          <Box sx={{ flex: '1 1 280px', minWidth: 0 }}>
            <BaseCard title="일반 카드" subTitle="클릭 이벤트 없음" elevation={1}>
              <Typography variant="body2">이 카드는 클릭 이벤트가 없습니다.</Typography>
            </BaseCard>
          </Box>
        </Stack>
      </Section>

      <Section title="actions — 하단 액션 버튼">
        <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap' }}>
          <Box sx={{ flex: '1 1 280px', minWidth: 0 }}>
            <BaseCard
              title="액션이 있는 카드"
              subTitle="하단에 버튼이 있습니다"
              elevation={2}
              actions={
                <>
                  <Button size="small" onClick={() => addLog('onClick → 확인 버튼')}>확인</Button>
                  <Button size="small" color="error" onClick={() => addLog('onClick → 삭제 버튼')}>삭제</Button>
                </>
              }
            >
              <Typography variant="body2">카드 내용입니다.</Typography>
            </BaseCard>
          </Box>
          <Box sx={{ flex: '1 1 280px', minWidth: 0 }}>
            <BaseCard
              title="높은 그림자"
              elevation={8}
              onClick={handleClick}
              actions={
                <Button size="small" variant="contained" onClick={(e) => { e.stopPropagation(); addLog('onClick → 버튼 클릭'); }}>
                  자세히보기
                </Button>
              }
            >
              <Typography variant="body2">elevation=8 카드</Typography>
            </BaseCard>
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
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>카드를 클릭하면 이벤트가 여기에 표시됩니다.</Typography>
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
