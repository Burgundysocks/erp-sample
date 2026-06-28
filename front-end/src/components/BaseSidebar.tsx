import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import {
  Box,
  Collapse,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
} from '@mui/material';
import { ReactNode, useState } from 'react';

export interface MenuItem {
  key: string;
  label: string;
  icon?: ReactNode;
  children?: MenuItem[];
}

interface BaseSidebarProps {
  items: MenuItem[];
  selectedKey?: string;
  onSelect: (key: string) => void;
  collapsed?: boolean;
  onCollapse?: (collapsed: boolean) => void;
  width?: number;
}

function MenuItemRow({
  item,
  selectedKey,
  onSelect,
  collapsed,
  depth,
}: {
  item: MenuItem;
  selectedKey?: string;
  onSelect: (key: string) => void;
  collapsed: boolean;
  depth: number;
}) {
  const [open, setOpen] = useState(false);
  const hasChildren = (item.children?.length ?? 0) > 0;

  const handleClick = () => {
    if (hasChildren) {
      setOpen((prev) => !prev);
    } else {
      onSelect(item.key);
    }
  };

  const row = (
    <ListItemButton
      selected={selectedKey === item.key}
      onClick={handleClick}
      sx={{ pl: 2 + depth * 2 }}
    >
      {item.icon && <ListItemIcon sx={{ minWidth: 36 }}>{item.icon}</ListItemIcon>}
      {!collapsed && <ListItemText primary={item.label} />}
      {!collapsed && hasChildren && (open ? <ExpandLess /> : <ExpandMore />)}
    </ListItemButton>
  );

  return (
    <>
      {collapsed && item.icon ? (
        <Tooltip title={item.label} placement="right">
          {row}
        </Tooltip>
      ) : (
        row
      )}
      {hasChildren && !collapsed && (
        <Collapse in={open} timeout="auto" unmountOnExit>
          <List disablePadding>
            {item.children!.map((child) => (
              <MenuItemRow
                key={child.key}
                item={child}
                selectedKey={selectedKey}
                onSelect={onSelect}
                collapsed={collapsed}
                depth={depth + 1}
              />
            ))}
          </List>
        </Collapse>
      )}
    </>
  );
}

export default function BaseSidebar({
  items,
  selectedKey,
  onSelect,
  collapsed = false,
  onCollapse,
  width = 240,
}: BaseSidebarProps) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: collapsed ? 64 : width,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: collapsed ? 64 : width,
          boxSizing: 'border-box',
          position: 'relative',
          transition: 'width 0.2s',
          overflowX: 'hidden',
        },
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1 }}>
        <IconButton size="small" onClick={() => onCollapse?.(!collapsed)}>
          {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </IconButton>
      </Box>
      <Divider />
      <List>
        {items.map((item) => (
          <MenuItemRow
            key={item.key}
            item={item}
            selectedKey={selectedKey}
            onSelect={onSelect}
            collapsed={collapsed}
            depth={0}
          />
        ))}
      </List>
    </Drawer>
  );
}
