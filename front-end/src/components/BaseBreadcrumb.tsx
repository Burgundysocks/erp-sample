import { Breadcrumbs, Link, Typography } from '@mui/material';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BaseBreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate?: (path: string) => void;
}

export default function BaseBreadcrumb({ items, onNavigate }: BaseBreadcrumbProps) {
  return (
    <Breadcrumbs>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        if (isLast || !item.path) {
          return (
            <Typography key={idx} variant="body2" sx={{ color: isLast ? 'text.primary' : 'text.secondary' }}>
              {item.label}
            </Typography>
          );
        }
        return (
          <Link
            key={idx}
            component="button"
            variant="body2"
            underline="hover"
            onClick={() => onNavigate?.(item.path!)}
            sx={{ cursor: 'pointer' }}
          >
            {item.label}
          </Link>
        );
      })}
    </Breadcrumbs>
  );
}
