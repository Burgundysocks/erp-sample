import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import {
  Box,
  Button,
  Divider,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';

const MOCK_POSTS = [
  {
    id: 1,
    title: '첫 번째 게시글입니다',
    content: '여기에 게시글 본문 내용이 들어갑니다.\n\n긴 내용도 잘 표시됩니다.',
    author: '홍길동',
    createdAt: '2026-06-28',
    views: 42,
  },
  {
    id: 2,
    title: 'MUI로 만든 게시판',
    content: 'Material UI를 활용하면 빠르게 예쁜 UI를 만들 수 있습니다.',
    author: '김철수',
    createdAt: '2026-06-27',
    views: 18,
  },
  {
    id: 3,
    title: 'React + TypeScript 조합 최고!',
    content: '타입 안전성 덕분에 개발 경험이 훨씬 좋아집니다.',
    author: '이영희',
    createdAt: '2026-06-26',
    views: 7,
  },
];

export default function PostDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const post = MOCK_POSTS.find((p) => p.id === Number(id));

  if (!post) {
    return (
      <Box sx={{ textAlign: 'center', mt: 8 }}>
        <Typography variant="h6" color="text.secondary">
          게시글을 찾을 수 없습니다.
        </Typography>
        <Button sx={{ mt: 2 }} onClick={() => navigate('/')}>
          목록으로
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/')}
        sx={{ mb: 2 }}
      >
        목록으로
      </Button>

      <Paper elevation={1} sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
          {post.title}
        </Typography>

        <Stack direction="row" spacing={3} sx={{ color: 'text.secondary', mb: 2 }}>
          <Typography variant="body2">작성자: {post.author}</Typography>
          <Typography variant="body2">작성일: {post.createdAt}</Typography>
          <Typography variant="body2">조회수: {post.views}</Typography>
        </Stack>

        <Divider sx={{ mb: 3 }} />

        <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', minHeight: 200 }}>
          {post.content}
        </Typography>

        <Divider sx={{ mt: 4, mb: 2 }} />

        <Stack direction="row" sx={{ justifyContent: 'flex-end' }} spacing={1}>
          <Button
            variant="outlined"
            startIcon={<EditIcon />}
            onClick={() => navigate(`/posts/${post.id}/edit`)}
          >
            수정
          </Button>
          <Button
            variant="outlined"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={() => navigate('/')}
          >
            삭제
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}
