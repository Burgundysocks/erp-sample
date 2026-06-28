import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  Box,
  Button,
  Divider,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function PostFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: API 연동 시 여기서 POST/PUT 요청
    alert(isEdit ? '수정되었습니다.' : '등록되었습니다.');
    navigate('/');
  };

  return (
    <Box>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 2 }}
      >
        뒤로가기
      </Button>

      <Paper elevation={1} sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 700 }}>
          {isEdit ? '게시글 수정' : '게시글 작성'}
        </Typography>
        <Divider sx={{ mb: 3 }} />

        <Box component="form" onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <TextField
              label="제목"
              fullWidth
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="제목을 입력하세요"
            />
            <TextField
              label="작성자"
              fullWidth
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="작성자명을 입력하세요"
            />
            <TextField
              label="내용"
              fullWidth
              required
              multiline
              rows={10}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="내용을 입력하세요"
            />

            <Stack direction="row" sx={{ justifyContent: 'flex-end' }} spacing={1}>
              <Button variant="outlined" onClick={() => navigate(-1)}>
                취소
              </Button>
              <Button type="submit" variant="contained">
                {isEdit ? '수정' : '등록'}
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}
