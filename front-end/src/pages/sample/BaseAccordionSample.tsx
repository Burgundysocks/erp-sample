import { Box, Divider, Typography } from '@mui/material';
import { useState } from 'react';
import BaseAccordion from '../../components/BaseAccordion';

const ITEMS = [
  {
    id: 'panel1',
    title: '자주 묻는 질문 1',
    content: <Typography variant="body2">배송은 주문 후 2-3 영업일 내에 이루어집니다.</Typography>,
  },
  {
    id: 'panel2',
    title: '자주 묻는 질문 2',
    content: <Typography variant="body2">반품은 구매일로부터 7일 이내에 가능합니다.</Typography>,
  },
  {
    id: 'panel3',
    title: '비활성화된 항목',
    content: <Typography variant="body2">이 항목은 비활성화되어 있습니다.</Typography>,
    disabled: true,
  },
  {
    id: 'panel4',
    title: '자주 묻는 질문 3',
    content: <Typography variant="body2">고객센터는 평일 09:00 ~ 18:00 운영합니다.</Typography>,
  },
];

export default function BaseAccordionSample() {
  const [log, setLog] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string | false>(false);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleChange = (id: string | false) => {
    addLog(`onChange → ${id === false ? 'false (닫힘)' : `"${id}"`}`);
    setExpanded(id);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseAccordion Sample
      </Typography>

      <Section title="onChange — 단일 확장 (exclusive)">
        <BaseAccordion items={ITEMS} expanded={expanded} onChange={handleChange} />
      </Section>

      <Section title="allowMultiple — 여러 항목 동시 확장">
        <BaseAccordion
          items={ITEMS}
          onChange={(id) => addLog(`onChange (multiple) → ${id === false ? 'false' : `"${id}"`}`)}
          allowMultiple
        />
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>아코디언을 클릭하면 이벤트가 여기에 표시됩니다.</Typography>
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
