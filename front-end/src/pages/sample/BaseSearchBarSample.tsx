import { Box, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseSearchBar from '../../components/BaseSearchBar';

export default function BaseSearchBarSample() {
  const [log, setLog] = useState<string[]>([]);
  const [searchValue, setSearchValue] = useState('');

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleSearch = (value: string) => {
    addLog(`onSearch → "${value}"`);
  };

  const handleChange = (value: string) => {
    addLog(`onChange → "${value}"`);
    setSearchValue(value);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseSearchBar Sample
      </Typography>

      <Section title="onSearch — 버튼 클릭 또는 Enter 키">
        <BaseSearchBar onSearch={handleSearch} />
      </Section>

      <Section title="onChange + onSearch">
        <BaseSearchBar
          value={searchValue}
          onChange={handleChange}
          onSearch={handleSearch}
          placeholder="실시간 변경 감지"
        />
        <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
          현재 값: "{searchValue}"
        </Typography>
      </Section>

      <Section title="커스텀 placeholder">
        <BaseSearchBar onSearch={handleSearch} placeholder="상품명, 브랜드, 카테고리 검색" />
      </Section>

      <Section title="disabled — 이벤트 차단">
        <BaseSearchBar onSearch={handleSearch} disabled />
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>검색하면 이벤트가 여기에 표시됩니다.</Typography>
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
      <Stack spacing={2} sx={{ maxWidth: 500 }}>{children}</Stack>
    </Box>
  );
}
