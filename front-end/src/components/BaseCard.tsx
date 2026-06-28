import {
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  Typography,
} from '@mui/material';
import { ReactNode } from 'react';

interface BaseCardProps {
  title?: string;
  subTitle?: string;
  children?: ReactNode;
  onClick?: () => void;
  clickable?: boolean;
  elevation?: number;
  actions?: ReactNode;
}

export default function BaseCard({
  title,
  subTitle,
  children,
  onClick,
  clickable,
  elevation = 1,
  actions,
}: BaseCardProps) {
  const isClickable = clickable ?? !!onClick;

  const content = (
    <CardContent>
      {title && (
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {title}
        </Typography>
      )}
      {subTitle && (
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
          {subTitle}
        </Typography>
      )}
      {children}
    </CardContent>
  );

  return (
    <Card elevation={elevation}>
      {isClickable && onClick ? (
        <CardActionArea onClick={onClick}>{content}</CardActionArea>
      ) : (
        content
      )}
      {actions && <CardActions>{actions}</CardActions>}
    </Card>
  );
}
