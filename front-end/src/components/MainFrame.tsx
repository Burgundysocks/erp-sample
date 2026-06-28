import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import {
  Box,
  Divider,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Typography,
} from '@mui/material';
import { ReactNode, useState } from 'react';
import { Outlet } from 'react-router-dom';

// ── 상수 ──────────────────────────────────────────────────
const HEADER_HEIGHT = 56;
const SIDEBAR_WIDTH = 220;
const SIDEBAR_COLLAPSED_WIDTH = 56;
const CONTENT_WIDTH = 1280;
const CONTENT_HEIGHT = 819;
// ─────────────────────────────────────────────────────────

export interface MenuItem {
  key: string;
  label: string;
  icon?: ReactNode;
}

export interface MenuGroup {
  groupLabel?: string;
  items: MenuItem[];
}

interface MainFrameProps {
  title?: string;
  headerRight?: ReactNode;
  menuGroups?: MenuGroup[];
  selectedKey?: string;
  onMenuSelect?: (key: string) => void;
}

export default function MainFrame({
  title = 'Application',
  headerRight,
  menuGroups = [],
  selectedKey,
  onMenuSelect,
}: MainFrameProps) {
  const [collapsed, setCollapsed] = useState(false);
  const sidebarWidth = collapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', bgcolor: 'grey.100' }}>

      {/* ── 헤더 (전체 너비 고정) ── */}
      <Box
        sx={{
          height: HEADER_HEIGHT,
          minHeight: HEADER_HEIGHT,
          display: 'flex',
          alignItems: 'center',
          px: 2.5,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          zIndex: 100,
          boxShadow: 2,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700, flex: 1, letterSpacing: 0.5 }}>
          {title}
        </Typography>
        {headerRight && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {headerRight}
          </Box>
        )}
      </Box>

      {/* ── 바디 (사이드바 + 컨텐츠) ── */}
      <Box sx={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

        {/* ── 사이드바 (고정) ── */}
        <Box
          sx={{
            width: sidebarWidth,
            minWidth: sidebarWidth,
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            bgcolor: 'grey.900',
            color: 'grey.100',
            transition: 'width 0.2s ease, min-width 0.2s ease',
            overflow: 'hidden',
            zIndex: 50,
            boxShadow: 3,
          }}
        >
          {/* 메뉴 목록 */}
          <Box sx={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', py: 1 }}>
            {menuGroups.map((group, gi) => (
              <Box key={gi}>
                {group.groupLabel && !collapsed && (
                  <Typography
                    variant="caption"
                    sx={{
                      px: 2,
                      pt: gi === 0 ? 1 : 2,
                      pb: 0.5,
                      display: 'block',
                      color: 'grey.500',
                      fontWeight: 600,
                      letterSpacing: 1,
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {group.groupLabel}
                  </Typography>
                )}
                {gi > 0 && collapsed && (
                  <Divider sx={{ borderColor: 'grey.700', my: 0.5 }} />
                )}
                <List dense disablePadding>
                  {group.items.map((item) => (
                    <Tooltip
                      key={item.key}
                      title={collapsed ? item.label : ''}
                      placement="right"
                      arrow
                    >
                      <ListItemButton
                        selected={selectedKey === item.key}
                        onClick={() => onMenuSelect?.(item.key)}
                        sx={{
                          px: collapsed ? 1.5 : 2,
                          py: 0.75,
                          mx: 0.5,
                          borderRadius: 1,
                          color: 'grey.300',
                          '&.Mui-selected': {
                            bgcolor: 'primary.main',
                            color: 'white',
                            '&:hover': { bgcolor: 'primary.dark' },
                          },
                          '&:hover': { bgcolor: 'grey.800' },
                        }}
                      >
                        {item.icon && (
                          <ListItemIcon sx={{ color: 'inherit', minWidth: collapsed ? 0 : 36 }}>
                            {item.icon}
                          </ListItemIcon>
                        )}
                        {!collapsed && (
                          <ListItemText
                            primary={
                              <Typography sx={{ fontSize: 14 }} noWrap>
                                {item.label}
                              </Typography>
                            }
                          />
                        )}
                      </ListItemButton>
                    </Tooltip>
                  ))}
                </List>
              </Box>
            ))}
          </Box>

          {/* 접힘/펼침 토글 */}
          <Box
            sx={{
              borderTop: '1px solid',
              borderColor: 'grey.700',
              display: 'flex',
              justifyContent: collapsed ? 'center' : 'flex-end',
              p: 0.5,
            }}
          >
            <IconButton
              size="small"
              onClick={() => setCollapsed((v) => !v)}
              sx={{ color: 'grey.400', '&:hover': { color: 'white' } }}
            >
              {collapsed ? <ChevronRightIcon fontSize="small" /> : <ChevronLeftIcon fontSize="small" />}
            </IconButton>
          </Box>
        </Box>

        {/* ── 컨텐츠 스크롤 영역 ── */}
        <Box sx={{ flex: 1, overflow: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* 1280 × 819 고정 컨텐츠 프레임 */}
          <Box
            sx={{
              width: CONTENT_WIDTH,
              minWidth: CONTENT_WIDTH,
              height: CONTENT_HEIGHT,
              minHeight: CONTENT_HEIGHT,
              bgcolor: 'background.paper',
              overflow: 'auto',
              boxShadow: 1,
              p: '15px',
            }}
          >
            <Outlet />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
