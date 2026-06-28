import { Box, Divider, TextField, Typography } from '@mui/material';
import BaseFormField from '../../components/BaseFormField';
import BaseTextField from '../../components/BaseTextField';

export default function BaseFormFieldSample() {
  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseFormField Sample
      </Typography>

      <Section title="direction=vertical (기본) — 세로 배치">
        <Box sx={{ maxWidth: 400 }}>
          <BaseFormField label="이름">
            <BaseTextField placeholder="이름을 입력하세요" />
          </BaseFormField>
          <BaseFormField label="이메일">
            <BaseTextField placeholder="이메일을 입력하세요" />
          </BaseFormField>
        </Box>
      </Section>

      <Section title="required — 필수 표시 (*)">
        <Box sx={{ maxWidth: 400 }}>
          <BaseFormField label="이름" required>
            <BaseTextField placeholder="필수 항목입니다" />
          </BaseFormField>
          <BaseFormField label="이메일" required>
            <TextField size="small" fullWidth placeholder="필수 이메일" />
          </BaseFormField>
        </Box>
      </Section>

      <Section title="error — 오류 메시지">
        <Box sx={{ maxWidth: 400 }}>
          <BaseFormField label="이름" required error="이름은 필수 입력 항목입니다.">
            <BaseTextField error placeholder="이름을 입력하세요" />
          </BaseFormField>
          <BaseFormField label="이메일" error="유효한 이메일 형식이 아닙니다.">
            <BaseTextField error value="잘못된 이메일" />
          </BaseFormField>
        </Box>
      </Section>

      <Section title="direction=horizontal — 가로 배치">
        <Box sx={{ maxWidth: 600 }}>
          <BaseFormField label="이름" direction="horizontal" required>
            <BaseTextField placeholder="이름을 입력하세요" />
          </BaseFormField>
          <BaseFormField label="이메일 주소" direction="horizontal" labelWidth={130}>
            <BaseTextField placeholder="이메일을 입력하세요" />
          </BaseFormField>
          <BaseFormField label="메모" direction="horizontal" error="필수 항목입니다.">
            <BaseTextField placeholder="메모" error />
          </BaseFormField>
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
