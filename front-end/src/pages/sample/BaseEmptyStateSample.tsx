import SearchOffIcon from '@mui/icons-material/SearchOff';
import { Box, Button, Divider, Typography } from '@mui/material';
import BaseEmptyState from '../../components/BaseEmptyState';

export default function BaseEmptyStateSample() {
  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseEmptyState Sample
      </Typography>

      <Section title="기본 — 메시지만">
        <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
          <BaseEmptyState />
        </Box>
      </Section>

      <Section title="message + description">
        <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
          <BaseEmptyState
            message="검색 결과가 없습니다."
            description="다른 검색어로 다시 시도해보세요."
          />
        </Box>
      </Section>

      <Section title="action 버튼 포함">
        <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
          <BaseEmptyState
            message="데이터가 없습니다."
            description="새로운 항목을 추가하여 시작하세요."
            action={<Button variant="contained" size="small">항목 추가</Button>}
          />
        </Box>
      </Section>

      <Section title="커스텀 아이콘">
        <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
          <BaseEmptyState
            icon={<SearchOffIcon sx={{ fontSize: 64, opacity: 0.4, color: 'primary.main' }} />}
            message="검색 결과 없음"
            description="필터 조건을 변경해보세요."
            action={<Button variant="outlined" size="small">필터 초기화</Button>}
          />
        </Box>
      </Section>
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
