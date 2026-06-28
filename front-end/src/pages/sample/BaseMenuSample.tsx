import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Box, Button, Divider, IconButton, Typography } from '@mui/material';
import { useState } from 'react';
import BaseMenu from '../../components/BaseMenu';

export default function BaseMenuSample() {
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleSelect = (value: string) => {
    addLog(`onSelect → "${value}"`);
  };

  // ─────────────────────────────────────────────────────────

  const menuItems = [
    { label: '편집', value: 'edit', icon: <EditIcon fontSize="small" /> },
    { label: '복사', value: 'copy', icon: <ContentCopyIcon fontSize="small" /> },
    { label: '삭제', value: 'delete', icon: <DeleteIcon fontSize="small" />, divider: true },
  ];

  const menuItemsWithDisabled = [
    { label: '보기', value: 'view' },
    { label: '편집', value: 'edit', icon: <EditIcon fontSize="small" /> },
    { label: '공유', value: 'share', disabled: true },
    { label: '삭제', value: 'delete', icon: <DeleteIcon fontSize="small" />, divider: true },
  ];

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseMenu Sample
      </Typography>

      <Section title="onSelect — 버튼 트리거">
        <BaseMenu
          items={menuItems}
          onSelect={handleSelect}
          trigger={<Button variant="outlined">메뉴 열기</Button>}
        />
      </Section>

      <Section title="아이콘 트리거 (MoreVert)">
        <BaseMenu
          items={menuItems}
          onSelect={handleSelect}
          trigger={<IconButton><MoreVertIcon /></IconButton>}
        />
      </Section>

      <Section title="disabled 항목 + divider">
        <BaseMenu
          items={menuItemsWithDisabled}
          onSelect={handleSelect}
          trigger={<Button variant="contained">작업 메뉴</Button>}
        />
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>메뉴 항목을 선택하면 이벤트가 여기에 표시됩니다.</Typography>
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
