import PersonIcon from '@mui/icons-material/Person';
import { Avatar } from '@mui/material';

interface BaseAvatarProps {
  src?: string;
  name?: string;
  size?: number;
  color?: string;
  onClick?: () => void;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0].toUpperCase())
    .slice(0, 2)
    .join('');
}

export default function BaseAvatar({
  src,
  name,
  size = 40,
  color,
  onClick,
}: BaseAvatarProps) {
  const initials = name ? getInitials(name) : undefined;

  return (
    <Avatar
      src={src}
      sx={{
        width: size,
        height: size,
        bgcolor: color ?? (src || !name ? undefined : 'primary.main'),
        cursor: onClick ? 'pointer' : 'default',
        fontSize: size * 0.4,
      }}
      onClick={onClick}
    >
      {!src && (initials ?? <PersonIcon sx={{ fontSize: size * 0.6 }} />)}
    </Avatar>
  );
}
