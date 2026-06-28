import {
  Box,
  Button,
  Step,
  StepContent,
  StepLabel,
  Stepper,
  Typography,
} from '@mui/material';

interface StepItem {
  label: string;
  description?: string;
  optional?: boolean;
}

interface BaseStepperProps {
  steps: StepItem[];
  activeStep: number;
  onStepChange: (step: number) => void;
  orientation?: 'horizontal' | 'vertical';
  nonLinear?: boolean;
}

export default function BaseStepper({
  steps,
  activeStep,
  onStepChange,
  orientation = 'horizontal',
  nonLinear,
}: BaseStepperProps) {
  const isFinished = activeStep >= steps.length;

  return (
    <Box>
      <Stepper activeStep={activeStep} orientation={orientation} nonLinear={nonLinear}>
        {steps.map((step, idx) => (
          <Step key={idx} onClick={nonLinear ? () => onStepChange(idx) : undefined}>
            <StepLabel
              optional={step.optional ? <Typography variant="caption">선택사항</Typography> : undefined}
              sx={{ cursor: nonLinear ? 'pointer' : 'default' }}
            >
              {step.label}
            </StepLabel>
            {orientation === 'vertical' && (
              <StepContent>
                {step.description && (
                  <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                    {step.description}
                  </Typography>
                )}
                <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => onStepChange(activeStep + 1)}
                    disabled={isFinished}
                  >
                    {activeStep === steps.length - 1 ? '완료' : '다음'}
                  </Button>
                  <Button
                    size="small"
                    onClick={() => onStepChange(activeStep - 1)}
                    disabled={activeStep === 0}
                  >
                    이전
                  </Button>
                </Box>
              </StepContent>
            )}
          </Step>
        ))}
      </Stepper>

      {orientation === 'horizontal' && (
        <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
          <Button
            onClick={() => onStepChange(activeStep - 1)}
            disabled={activeStep === 0}
          >
            이전
          </Button>
          <Button
            variant="contained"
            onClick={() => onStepChange(isFinished ? 0 : activeStep + 1)}
          >
            {isFinished ? '처음으로' : activeStep === steps.length - 1 ? '완료' : '다음'}
          </Button>
        </Box>
      )}

      {isFinished && orientation === 'horizontal' && (
        <Typography variant="body2" sx={{ mt: 2, color: 'success.main' }}>
          모든 단계가 완료되었습니다!
        </Typography>
      )}
    </Box>
  );
}
