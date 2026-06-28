import { Box, Tab, Tabs } from '@mui/material';
import { ReactNode } from 'react';

interface TabItem {
  label: string;
  value: string;
  disabled?: boolean;
  content?: ReactNode;
}

interface BaseTabsProps {
  tabs: TabItem[];
  value: string;
  onChange: (value: string) => void;
  variant?: 'standard' | 'scrollable' | 'fullWidth';
}

export default function BaseTabs({
  tabs,
  value,
  onChange,
  variant = 'standard',
}: BaseTabsProps) {
  const activeTab = tabs.find((t) => t.value === value);

  return (
    <Box>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          value={value}
          onChange={(_e, newValue) => onChange(newValue)}
          variant={variant}
          scrollButtons={variant === 'scrollable' ? 'auto' : undefined}
        >
          {tabs.map((tab) => (
            <Tab
              key={tab.value}
              label={tab.label}
              value={tab.value}
              disabled={tab.disabled}
            />
          ))}
        </Tabs>
      </Box>
      {activeTab?.content && (
        <Box sx={{ pt: 2 }}>{activeTab.content}</Box>
      )}
    </Box>
  );
}
