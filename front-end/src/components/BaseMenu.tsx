import { Divider, Menu, MenuItem as MuiMenuItem, ListItemIcon, ListItemText } from '@mui/material';
import { MouseEvent, ReactElement, ReactNode, cloneElement, useState } from 'react';

interface MenuItemDef {
  label: string;
  value: string;
  icon?: ReactNode;
  disabled?: boolean;
  divider?: boolean;
}

interface BaseMenuProps {
  items: MenuItemDef[];
  onSelect: (value: string) => void;
  trigger: ReactElement<{ onClick?: (e: MouseEvent<HTMLElement>) => void }>;
}

export default function BaseMenu({ items, onSelect, trigger }: BaseMenuProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleOpen = (e: MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };

  const handleClose = () => setAnchorEl(null);

  const handleSelect = (value: string) => {
    onSelect(value);
    handleClose();
  };

  const triggerWithProps = cloneElement(trigger, { onClick: handleOpen });

  return (
    <>
      {triggerWithProps}
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        {items.map((item) => [
          item.divider && <Divider key={`divider-${item.value}`} />,
          <MuiMenuItem
            key={item.value}
            onClick={() => handleSelect(item.value)}
            disabled={item.disabled}
          >
            {item.icon && <ListItemIcon>{item.icon}</ListItemIcon>}
            <ListItemText>{item.label}</ListItemText>
          </MuiMenuItem>,
        ])}
      </Menu>
    </>
  );
}
