import MenuIcon from '@mui/icons-material/Menu';
import {
  AppBar,
  Box,
  Drawer,
  IconButton,
  Toolbar,
  Typography,
} from '@mui/material';
import { ReactNode, useState } from 'react';

interface BaseLayoutProps {
  children: ReactNode;
  title?: string;
  onTitleClick?: () => void;
  sidebarContent?: ReactNode;
  sidebarWidth?: number;
}

export default function BaseLayout({
  children,
  title,
  onTitleClick,
  sidebarContent,
  sidebarWidth = 240,
}: BaseLayoutProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          {sidebarContent && (
            <IconButton
              color="inherit"
              edge="start"
              sx={{ mr: 1 }}
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          )}
          {title && (
            <Typography
              variant="h6"
              sx={{ flexGrow: 1, cursor: onTitleClick ? 'pointer' : 'default', fontWeight: 700 }}
              onClick={onTitleClick}
            >
              {title}
            </Typography>
          )}
        </Toolbar>
      </AppBar>

      {sidebarContent && (
        <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
          <Box sx={{ width: sidebarWidth, pt: 2 }}>{sidebarContent}</Box>
        </Drawer>
      )}

      <Box component="main" sx={{ flex: 1, p: 2 }}>
        {children}
      </Box>
    </Box>
  );
}
