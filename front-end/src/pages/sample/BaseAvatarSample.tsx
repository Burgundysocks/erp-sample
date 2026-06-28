import { Box, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseAvatar from '../../components/BaseAvatar';

export default function BaseAvatarSample() {
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleClick = () => {
    addLog('onClick → 아바타 클릭됨');
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseAvatar Sample
      </Typography>

      <Section title="src — 이미지 아바타">
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <BaseAvatar src="https://i.pravatar.cc/150?img=1" name="User One" size={40} />
          <BaseAvatar src="https://i.pravatar.cc/150?img=2" name="User Two" size={60} />
          <BaseAvatar src="https://i.pravatar.cc/150?img=3" name="User Three" size={80} />
        </Stack>
      </Section>

      <Section title="name — 이니셜 아바타">
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <BaseAvatar name="홍길동" />
          <BaseAvatar name="Kim Chulsoo" />
          <BaseAvatar name="Alice Bob" color="#9c27b0" />
          <BaseAvatar name="John" color="#e91e63" />
        </Stack>
      </Section>

      <Section title="아이콘 아바타 (src, name 없음)">
        <BaseAvatar />
        <BaseAvatar size={60} />
        <BaseAvatar size={80} />
      </Section>

      <Section title="sizes — 다양한 크기">
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Box sx={{ textAlign: 'center' }}>
            <BaseAvatar name="홍길동" size={24} />
            <Typography variant="caption">24</Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <BaseAvatar name="홍길동" size={40} />
            <Typography variant="caption">40</Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <BaseAvatar name="홍길동" size={56} />
            <Typography variant="caption">56</Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <BaseAvatar name="홍길동" size={80} />
            <Typography variant="caption">80</Typography>
          </Box>
        </Stack>
      </Section>

      <Section title="onClick — 클릭 이벤트">
        <Stack direction="row" spacing={2}>
          <BaseAvatar name="홍길동" onClick={handleClick} />
          <BaseAvatar src="https://i.pravatar.cc/150?img=5" onClick={handleClick} />
          <BaseAvatar onClick={handleClick} />
        </Stack>
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>아바타를 클릭하면 이벤트가 여기에 표시됩니다.</Typography>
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
