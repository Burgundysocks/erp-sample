import { Box, Divider, Typography } from '@mui/material';
import { useState } from 'react';
import BaseTabs from '../../components/BaseTabs';

const TABS = [
  {
    label: '개요',
    value: 'overview',
    content: (
      <Box>
        <Typography variant="body1" sx={{ fontWeight: 600 }}>개요 탭 내용</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
          이 섹션에서는 전체적인 개요를 확인할 수 있습니다.
        </Typography>
      </Box>
    ),
  },
  {
    label: '상세',
    value: 'detail',
    content: (
      <Box>
        <Typography variant="body1" sx={{ fontWeight: 600 }}>상세 탭 내용</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
          상세 정보를 확인하세요.
        </Typography>
      </Box>
    ),
  },
  {
    label: '비활성화',
    value: 'disabled',
    disabled: true,
    content: <Typography>이 탭은 비활성화되어 있습니다.</Typography>,
  },
  {
    label: '설정',
    value: 'settings',
    content: (
      <Box>
        <Typography variant="body1" sx={{ fontWeight: 600 }}>설정 탭 내용</Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
          설정을 변경하세요.
        </Typography>
      </Box>
    ),
  },
];

export default function BaseTabsSample() {
  const [log, setLog] = useState<string[]>([]);
  const [tab, setTab] = useState('overview');
  const [scrollTab, setScrollTab] = useState('tab1');

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleChange = (value: string) => {
    addLog(`onChange → "${value}"`);
    setTab(value);
  };

  // ─────────────────────────────────────────────────────────

  const scrollTabs = Array.from({ length: 8 }, (_, i) => ({
    label: `탭 ${i + 1}`,
    value: `tab${i + 1}`,
    content: <Typography variant="body2">탭 {i + 1}의 내용입니다.</Typography>,
  }));

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseTabs Sample
      </Typography>

      <Section title="onChange — 기본 (disabled 탭 포함)">
        <BaseTabs tabs={TABS} value={tab} onChange={handleChange} />
      </Section>

      <Section title="variant=scrollable">
        <BaseTabs
          tabs={scrollTabs}
          value={scrollTab}
          onChange={(v) => { setScrollTab(v); addLog(`onChange (scrollable) → "${v}"`); }}
          variant="scrollable"
        />
      </Section>

      <Section title="variant=fullWidth">
        <BaseTabs
          tabs={TABS.slice(0, 3)}
          value={tab}
          onChange={handleChange}
          variant="fullWidth"
        />
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>탭을 클릭하면 이벤트가 여기에 표시됩니다.</Typography>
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
