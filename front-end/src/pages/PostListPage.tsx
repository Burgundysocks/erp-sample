import AddIcon from '@mui/icons-material/Add';
import {
  Box,
  Button,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Post } from '../types/post';

const MOCK_POSTS: Post[] = [
  {
    id: 1,
    title: '첫 번째 게시글입니다',
    content: '내용입니다.',
    author: '홍길동',
    createdAt: '2026-06-28',
    views: 42,
  },
  {
    id: 2,
    title: 'MUI로 만든 게시판',
    content: '내용입니다.',
    author: '김철수',
    createdAt: '2026-06-27',
    views: 18,
  },
  {
    id: 3,
    title: 'React + TypeScript 조합 최고!',
    content: '내용입니다.',
    author: '이영희',
    createdAt: '2026-06-26',
    views: 7,
  },
];

export default function PostListPage() {
  const navigate = useNavigate();

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 700 }}>
          전체 게시글
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate('/posts/new')}
        >
          글쓰기
        </Button>
      </Box>

      <TableContainer component={Paper} elevation={1}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: 'grey.50' }}>
              <TableCell width={60} align="center">번호</TableCell>
              <TableCell>제목</TableCell>
              <TableCell width={100} align="center">작성자</TableCell>
              <TableCell width={120} align="center">작성일</TableCell>
              <TableCell width={80} align="center">조회수</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {MOCK_POSTS.map((post) => (
              <TableRow
                key={post.id}
                hover
                sx={{ cursor: 'pointer' }}
                onClick={() => navigate(`/posts/${post.id}`)}
              >
                <TableCell align="center">
                  <Chip label={post.id} size="small" variant="outlined" />
                </TableCell>
                <TableCell>{post.title}</TableCell>
                <TableCell align="center">{post.author}</TableCell>
                <TableCell align="center">{post.createdAt}</TableCell>
                <TableCell align="center">{post.views}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
