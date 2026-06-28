import { Box, Skeleton } from '@mui/material';

interface BaseSkeletonProps {
  variant?: 'text' | 'rectangular' | 'circular' | 'rounded';
  width?: number | string;
  height?: number | string;
  count?: number;
  animation?: 'pulse' | 'wave' | false;
}

export default function BaseSkeleton({
  variant = 'rectangular',
  width,
  height,
  count = 1,
  animation = 'wave',
}: BaseSkeletonProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton
          key={i}
          variant={variant}
          width={width}
          height={height}
          animation={animation}
        />
      ))}
    </Box>
  );
}
