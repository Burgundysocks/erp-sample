import { Box, Divider, Typography } from '@mui/material';
import { useState } from 'react';
import BaseStepper from '../../components/BaseStepper';

const HORIZONTAL_STEPS = [
  { label: '기본 정보', description: '이름, 이메일 등을 입력합니다.' },
  { label: '주소 정보', description: '배송지 주소를 입력합니다.' },
  { label: '결제 수단', description: '결제 방법을 선택합니다.', optional: true },
  { label: '최종 확인', description: '주문 내용을 확인합니다.' },
];

const VERTICAL_STEPS = [
  { label: '계정 생성', description: '이메일과 비밀번호를 설정하세요.' },
  { label: '프로필 설정', description: '이름과 프로필 사진을 업로드하세요.', optional: true },
  { label: '완료', description: '설정이 완료되었습니다.' },
];

export default function BaseStepperSample() {
  const [log, setLog] = useState<string[]>([]);
  const [hStep, setHStep] = useState(0);
  const [vStep, setVStep] = useState(0);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleHStepChange = (step: number) => {
    addLog(`onStepChange (horizontal) → ${step}`);
    setHStep(step);
  };

  const handleVStepChange = (step: number) => {
    addLog(`onStepChange (vertical) → ${step}`);
    setVStep(step);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseStepper Sample
      </Typography>

      <Section title="horizontal — 가로 스텝 (optional 포함)">
        <BaseStepper
          steps={HORIZONTAL_STEPS}
          activeStep={hStep}
          onStepChange={handleHStepChange}
          orientation="horizontal"
        />
      </Section>

      <Section title="vertical — 세로 스텝">
        <BaseStepper
          steps={VERTICAL_STEPS}
          activeStep={vStep}
          onStepChange={handleVStepChange}
          orientation="vertical"
        />
      </Section>

      <Section title="nonLinear — 자유 이동">
        <BaseStepper
          steps={HORIZONTAL_STEPS}
          activeStep={0}
          onStepChange={(s) => addLog(`onStepChange (nonLinear) → ${s}`)}
          orientation="horizontal"
          nonLinear
        />
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>스텝을 변경하면 이벤트가 여기에 표시됩니다.</Typography>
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
