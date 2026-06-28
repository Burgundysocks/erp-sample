import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseModal from '../../components/BaseModal';

export default function BaseModalSample() {
  const [log, setLog] = useState<string[]>([]);
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [openSize, setOpenSize] = useState<'xs' | 'sm' | 'md' | 'lg' | null>(null);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleClose = () => {
    addLog('onClose → 모달 닫힘');
    setOpen1(false);
    setOpen2(false);
    setOpenSize(null);
  };

  const handleConfirm = () => {
    addLog('onConfirm → 확인 버튼 클릭');
    handleClose();
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseModal Sample
      </Typography>

      <Section title="onClose + onConfirm">
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
          <Button variant="contained" onClick={() => { setOpen1(true); addLog('모달 열기 (확인+취소)'); }}>
            기본 모달 열기
          </Button>
          <Button variant="outlined" onClick={() => { setOpen2(true); addLog('모달 열기 (닫기만)'); }}>
            닫기만 있는 모달
          </Button>
        </Stack>

        <BaseModal
          open={open1}
          onClose={handleClose}
          onConfirm={handleConfirm}
          title="확인이 필요합니다"
          confirmText="저장"
          cancelText="취소"
        >
          <Typography variant="body2">변경 사항을 저장하시겠습니까?</Typography>
        </BaseModal>

        <BaseModal
          open={open2}
          onClose={handleClose}
          title="안내"
          hideActions={false}
          cancelText="닫기"
        >
          <Typography variant="body2">작업이 완료되었습니다.</Typography>
        </BaseModal>
      </Section>

      <Section title="maxWidth — 다양한 크기">
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }}>
          {(['xs', 'sm', 'md', 'lg'] as const).map((size) => (
            <Button
              key={size}
              variant="outlined"
              size="small"
              onClick={() => { setOpenSize(size); addLog(`모달 열기 maxWidth=${size}`); }}
            >
              {size}
            </Button>
          ))}
        </Stack>
        {openSize && (
          <BaseModal
            open={!!openSize}
            onClose={handleClose}
            onConfirm={handleConfirm}
            title={`maxWidth="${openSize}" 모달`}
            maxWidth={openSize}
          >
            <Typography variant="body2">이 모달의 최대 너비는 "{openSize}"입니다.</Typography>
          </BaseModal>
        )}
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>버튼을 클릭하면 이벤트가 여기에 표시됩니다.</Typography>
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
