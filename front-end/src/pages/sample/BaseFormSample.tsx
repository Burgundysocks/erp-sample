import { Box, Button, Divider, Stack, TextField, Typography } from '@mui/material';
import { FormEvent, useState } from 'react';
import BaseForm from '../../components/BaseForm';

export default function BaseFormSample() {
  const [log, setLog] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleSubmit = (_e: FormEvent<HTMLFormElement>) => {
    addLog(`onSubmit → name:"${name}", email:"${email}"`);
  };

  const handleReset = () => {
    addLog('onReset → 폼 초기화');
    setName('');
    setEmail('');
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseForm Sample
      </Typography>

      <Section title="onSubmit + onReset">
        <BaseForm onSubmit={handleSubmit} onReset={handleReset}>
          <Stack spacing={2} sx={{ maxWidth: 400 }}>
            <TextField
              label="이름"
              size="small"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />
            <TextField
              label="이메일"
              size="small"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
            />
            <Stack direction="row" spacing={1}>
              <Button variant="contained" type="submit">제출</Button>
              <Button variant="outlined" type="reset">초기화</Button>
            </Stack>
          </Stack>
        </BaseForm>
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>폼을 제출하면 이벤트가 여기에 표시됩니다.</Typography>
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
