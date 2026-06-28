import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import SettingsIcon from '@mui/icons-material/Settings';
import { Box, Divider, Typography } from '@mui/material';
import { useState } from 'react';
import BaseSidebar, { MenuItem } from '../../components/BaseSidebar';

const MENU_ITEMS: MenuItem[] = [
  { key: 'dashboard', label: '대시보드', icon: <DashboardIcon fontSize="small" /> },
  {
    key: 'users',
    label: '사용자',
    icon: <PeopleIcon fontSize="small" />,
    children: [
      { key: 'users-list', label: '사용자 목록' },
      { key: 'users-add', label: '사용자 추가' },
      { key: 'users-roles', label: '역할 관리' },
    ],
  },
  {
    key: 'settings',
    label: '설정',
    icon: <SettingsIcon fontSize="small" />,
    children: [
      { key: 'settings-general', label: '일반 설정' },
      { key: 'settings-security', label: '보안 설정' },
    ],
  },
];

export default function BaseSidebarSample() {
  const [log, setLog] = useState<string[]>([]);
  const [selectedKey, setSelectedKey] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleSelect = (key: string) => {
    addLog(`onSelect → "${key}"`);
    setSelectedKey(key);
  };

  const handleCollapse = (value: boolean) => {
    addLog(`onCollapse → ${value}`);
    setCollapsed(value);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseSidebar Sample
      </Typography>

      <Section title="onSelect + onCollapse + 중첩 메뉴">
        <Box sx={{ display: 'flex', border: '1px solid', borderColor: 'divider', borderRadius: 1, overflow: 'hidden', height: 400 }}>
          <BaseSidebar
            items={MENU_ITEMS}
            selectedKey={selectedKey}
            onSelect={handleSelect}
            collapsed={collapsed}
            onCollapse={handleCollapse}
          />
          <Box sx={{ flex: 1, p: 2 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              선택된 메뉴: <strong>{selectedKey}</strong>
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
              접힌 상태: <strong>{collapsed ? '접힘' : '펼침'}</strong>
            </Typography>
          </Box>
        </Box>
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>메뉴를 클릭하면 이벤트가 여기에 표시됩니다.</Typography>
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
