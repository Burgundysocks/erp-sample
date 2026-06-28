import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import BaseTable, { Column } from '../../components/BaseTable';

interface User {
  id: number;
  name: string;
  email: string;
  age: number;
  role: string;
}

const INITIAL_ROWS: User[] = [
  { id: 1, name: '홍길동', email: 'hong@example.com', age: 30, role: '관리자' },
  { id: 2, name: '김철수', email: 'kim@example.com', age: 25, role: '사용자' },
  { id: 3, name: '이영희', email: 'lee@example.com', age: 28, role: '편집자' },
  { id: 4, name: '박민준', email: 'park@example.com', age: 35, role: '사용자' },
  { id: 5, name: '최지은', email: 'choi@example.com', age: 22, role: '뷰어' },
];

const COLUMNS: Column<User>[] = [
  { key: 'id', label: 'ID', width: 60, align: 'center' },
  { key: 'name', label: '이름', width: 120 },
  { key: 'email', label: '이메일' },
  { key: 'age', label: '나이', width: 80, align: 'center' },
  { key: 'role', label: '역할', width: 100 },
];

export default function BaseTableSample() {
  const [log, setLog] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [rows, setRows] = useState<User[]>(INITIAL_ROWS);

  const addLog = (msg: string) =>
    setLog((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));

  // ── 이벤트 정의 ──────────────────────────────────────────

  const handleRowClick = (row: User) => {
    addLog(`onRowClick → id:${row.id} "${row.name}"`);
  };

  const handleSort = (key: keyof User, direction: 'asc' | 'desc') => {
    addLog(`onSort → key:"${String(key)}" direction:"${direction}"`);
    const sorted = [...rows].sort((a, b) => {
      const av = a[key];
      const bv = b[key];
      if (av < bv) return direction === 'asc' ? -1 : 1;
      if (av > bv) return direction === 'asc' ? 1 : -1;
      return 0;
    });
    setRows(sorted);
  };

  const handleSelectionChange = (selected: User[]) => {
    addLog(`onSelectionChange → ${selected.length}개 선택 [${selected.map((r) => r.name).join(', ')}]`);
  };

  const simulateLoading = () => {
    setLoading(true);
    addLog('loading 시작...');
    setTimeout(() => {
      setLoading(false);
      addLog('loading 완료');
    }, 2000);
  };

  // ─────────────────────────────────────────────────────────

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
        BaseTable Sample
      </Typography>

      <Section title="onRowClick + onSort">
        <BaseTable
          columns={COLUMNS}
          rows={rows}
          onRowClick={handleRowClick}
          onSort={handleSort}
        />
      </Section>

      <Section title="selectable + onSelectionChange">
        <BaseTable
          columns={COLUMNS}
          rows={rows}
          selectable
          onSelectionChange={handleSelectionChange}
        />
      </Section>

      <Section title="loading 상태 (Skeleton)">
        <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
          <Button variant="outlined" size="small" onClick={simulateLoading}>
            로딩 시뮬레이션 (2초)
          </Button>
        </Stack>
        <BaseTable columns={COLUMNS} rows={rows} loading={loading} />
      </Section>

      <Section title="빈 데이터 (emptyMessage)">
        <BaseTable columns={COLUMNS} rows={[]} emptyMessage="조회된 데이터가 없습니다." />
      </Section>

      <Box sx={{ mt: 4 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: 'text.secondary' }}>
          이벤트 로그
        </Typography>
        <Divider sx={{ mb: 1 }} />
        <Box sx={{ bgcolor: 'grey.900', color: 'grey.100', borderRadius: 1, p: 2, minHeight: 120, fontFamily: 'monospace', fontSize: 13 }}>
          {log.length === 0 ? (
            <Typography sx={{ color: 'grey.500', fontSize: 13 }}>테이블을 조작하면 이벤트가 여기에 표시됩니다.</Typography>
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
