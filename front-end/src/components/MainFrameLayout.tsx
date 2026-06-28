import ArticleIcon from '@mui/icons-material/Article';
import BarChartIcon from '@mui/icons-material/BarChart';
import DashboardIcon from '@mui/icons-material/Dashboard';
import GroupIcon from '@mui/icons-material/Group';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import SettingsIcon from '@mui/icons-material/Settings';
import WidgetsIcon from '@mui/icons-material/Widgets';
import { Avatar, Badge, IconButton } from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import MainFrame, { MenuGroup } from './MainFrame';

const MENU_GROUPS: MenuGroup[] = [
  {
    groupLabel: '메인',
    items: [
      { key: '/app/dashboard', label: '대시보드', icon: <DashboardIcon fontSize="small" /> },
    ],
  },
  {
    groupLabel: '업무',
    items: [
      { key: '/app/order',     label: '주문 관리', icon: <ReceiptLongIcon fontSize="small" /> },
      { key: '/app/inventory', label: '재고 관리', icon: <Inventory2Icon fontSize="small" /> },
      { key: '/app/report',    label: '보고서',    icon: <BarChartIcon fontSize="small" /> },
    ],
  },
  {
    groupLabel: '관리',
    items: [
      { key: '/app/user',     label: '사용자 관리', icon: <GroupIcon fontSize="small" /> },
      { key: '/app/board',    label: '게시판',      icon: <ArticleIcon fontSize="small" /> },
      { key: '/app/settings', label: '설정',        icon: <SettingsIcon fontSize="small" /> },
    ],
  },
  {
    groupLabel: '개발',
    items: [
      { key: '/app/sample', label: '컴포넌트 샘플', icon: <WidgetsIcon fontSize="small" /> },
    ],
  },
];

export default function MainFrameLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const headerRight = (
    <>
      <IconButton size="small" sx={{ color: 'white' }}>
        <Badge badgeContent={3} color="error">
          <NotificationsIcon fontSize="small" />
        </Badge>
      </IconButton>
      <Avatar
        sx={{ width: 28, height: 28, bgcolor: 'primary.dark', fontSize: 13, cursor: 'pointer' }}
      >
        홍
      </Avatar>
    </>
  );

  return (
    <MainFrame
      title="ERP System"
      headerRight={headerRight}
      menuGroups={MENU_GROUPS}
      selectedKey={pathname}
      onMenuSelect={(key) => navigate(key)}
    />
  );
}
