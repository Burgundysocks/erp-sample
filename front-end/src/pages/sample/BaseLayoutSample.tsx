import { Box, Button, Divider, List, ListItem, ListItemText, Typography } from '@mui/material';
import { useState } from 'react';
import BaseLayout from '../../components/BaseLayout';

const sidebarContent = (
  <List>
    {['대시보드', '사용자 관리', '설정', '로그아웃'].map((item) => (
      <ListItem key={item} component="li" sx={{ cursor: 'pointer' }}>
        <ListItemText primary={item} />
      </ListItem>
    ))}
  </List>
);

export default function BaseLayoutSample() {
  const [log, setLog] = useState<string[]>([]);
  const [showSidebar, setShowSidebar] = useState(false);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseLayout Sample
      </Typography>

      <Section title="사이드바 없는 레이아웃">
        <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1, overflow: 'hidden', height: 200 }}>
          <BaseLayout title="앱 제목" onTitleClick={() => addLog('onTitleClick → 제목 클릭')}>
            <Typography variant="body2">메인 컨텐츠 영역입니다.</Typography>
          </BaseLayout>
        </Box>
      </Section>

      <Section title="사이드바 있는 레이아웃 (햄버거 버튼 클릭)">
        <Button variant="outlined" size="small" onClick={() => setShowSidebar(!showSidebar)} sx={{ mb: 2 }}>
          {showSidebar ? '사이드바 숨기기' : '사이드바 보기'}
        </Button>
        <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1, overflow: 'hidden', height: 250 }}>
          <BaseLayout
            title="앱 제목"
            sidebarContent={showSidebar ? sidebarContent : undefined}
            onTitleClick={() => addLog('onTitleClick → 제목 클릭')}
          >
            <Typography variant="body2">
              {showSidebar ? '햄버거 아이콘(☰)을 클릭하면 사이드바가 열립니다.' : '사이드바가 비활성화된 상태입니다.'}
            </Typography>
          </BaseLayout>
        </Box>
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>제목을 클릭하면 이벤트가 여기에 표시됩니다.</Typography>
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
