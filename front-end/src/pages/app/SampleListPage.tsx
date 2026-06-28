import { Box, Card, CardActionArea, CardContent, Chip, Divider, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

interface ComponentItem {
  name: string;
  description: string;
  path: string;
}

interface ComponentCategory {
  label: string;
  items: ComponentItem[];
}

const CATEGORIES: ComponentCategory[] = [
  {
    label: '입력 (Input)',
    items: [
      { name: 'BaseButton',       description: 'variant, size, loading 상태, onClick 재정의',              path: '/app/sample/button' },
      { name: 'BaseTextField',    description: 'onChange → (value: string) 단순화, 에러 상태',             path: '/app/sample/textfield' },
      { name: 'BaseSelect',       description: '옵션 타입 정의, onChange 재정의',                          path: '/app/sample/select' },
      { name: 'BaseCheckbox',     description: 'checked/onChange(checked: boolean) 재정의',               path: '/app/sample/checkbox' },
      { name: 'BaseRadioGroup',   description: '옵션 기반 렌더링, onChange 재정의',                        path: '/app/sample/radiogroup' },
      { name: 'BaseSwitch',       description: 'on/off toggle, onChange 재정의',                          path: '/app/sample/switch' },
      { name: 'BaseTextarea',     description: 'rows, maxLength, onChange 재정의',                        path: '/app/sample/textarea' },
      { name: 'BaseAutocomplete', description: '검색 + 선택, onSelect 재정의',                            path: '/app/sample/autocomplete' },
      { name: 'BaseDatePicker',   description: '날짜 선택, onChange → (date: string)',                    path: '/app/sample/datepicker' },
      { name: 'BaseFileUpload',   description: '파일 선택, onFileChange 재정의, accept/multiple 지원',    path: '/app/sample/fileupload' },
    ],
  },
  {
    label: '데이터 표시 (Display)',
    items: [
      { name: 'BaseTable',       description: 'columns 설정 기반, onRowClick, onSort, onSelectionChange', path: '/app/sample/table' },
      { name: 'BasePagination',  description: '페이지/사이즈 변경, onChange 재정의',                      path: '/app/sample/pagination' },
      { name: 'BaseCard',        description: '클릭 가능 여부, onClick 재정의',                           path: '/app/sample/card' },
      { name: 'BaseBadge',       description: '숫자/텍스트 뱃지',                                         path: '/app/sample/badge' },
      { name: 'BaseChip',        description: '태그, 삭제 가능 여부, onDelete 재정의',                    path: '/app/sample/chip' },
      { name: 'BaseTooltip',     description: '텍스트/컴포넌트 툴팁',                                    path: '/app/sample/tooltip' },
      { name: 'BaseAvatar',      description: '이미지/이니셜 기반',                                       path: '/app/sample/avatar' },
      { name: 'BaseSkeleton',    description: '로딩 플레이스홀더',                                        path: '/app/sample/skeleton' },
      { name: 'BaseEmptyState',  description: '데이터 없음 상태 표시',                                    path: '/app/sample/emptystate' },
      { name: 'BaseProgressBar', description: '진행률 표시 (linear / circular)',                          path: '/app/sample/progressbar' },
    ],
  },
  {
    label: '레이아웃 (Layout)',
    items: [
      { name: 'BaseLayout',     description: 'AppBar + Sidebar + Content 구조',      path: '/app/sample/layout' },
      { name: 'BasePageHeader', description: '페이지 제목 + 액션 버튼 영역',           path: '/app/sample/pageheader' },
      { name: 'BaseSidebar',    description: '접힘/펼침, 메뉴 트리',                  path: '/app/sample/sidebar' },
      { name: 'BaseTabs',       description: '탭 전환, onChange 재정의',              path: '/app/sample/tabs' },
      { name: 'BaseAccordion',  description: '접힘/펼침, onChange 재정의',            path: '/app/sample/accordion' },
      { name: 'BaseBreadcrumb', description: '경로 표시, onNavigate 재정의',          path: '/app/sample/breadcrumb' },
      { name: 'BaseDivider',    description: '수평/수직 구분선',                      path: '/app/sample/divider' },
    ],
  },
  {
    label: '피드백 (Feedback)',
    items: [
      { name: 'BaseModal',         description: 'onClose, onConfirm 표준화',                path: '/app/sample/modal' },
      { name: 'BaseConfirmDialog', description: '확인/취소 다이얼로그, onConfirm/onCancel', path: '/app/sample/confirmdialog' },
      { name: 'BaseAlert',         description: 'success/warning/error/info 타입',          path: '/app/sample/alert' },
      { name: 'BaseToast',         description: '자동 닫힘 알림 (Snackbar 기반)',            path: '/app/sample/toast' },
      { name: 'BaseSpinner',       description: '로딩 스피너, 전체 화면 오버레이 옵션',      path: '/app/sample/spinner' },
    ],
  },
  {
    label: '폼 (Form)',
    items: [
      { name: 'BaseForm',      description: 'onSubmit 래핑, validation 연동',       path: '/app/sample/form' },
      { name: 'BaseFormField', description: 'Label + Input + ErrorMessage 묶음',    path: '/app/sample/formfield' },
      { name: 'BaseSearchBar', description: '검색 입력 + 버튼, onSearch 재정의',    path: '/app/sample/searchbar' },
    ],
  },
  {
    label: '네비게이션 (Navigation)',
    items: [
      { name: 'BaseMenu',    description: '드롭다운 메뉴, onSelect 재정의',          path: '/app/sample/menu' },
      { name: 'BaseStepper', description: '단계 표시, 수평/수직, onStepChange',     path: '/app/sample/stepper' },
    ],
  },
];

export default function SampleListPage() {
  const navigate = useNavigate();

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
        컴포넌트 샘플
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        총 {CATEGORIES.reduce((acc, c) => acc + c.items.length, 0)}개의 공통 컴포넌트 —
        카드를 클릭하면 이벤트 샘플 페이지로 이동합니다.
      </Typography>

      {CATEGORIES.map((category) => (
        <Box key={category.label} sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              {category.label}
            </Typography>
            <Chip label={category.items.length} size="small" color="primary" variant="outlined" />
          </Box>
          <Divider sx={{ mb: 2 }} />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: 1.5,
            }}
          >
            {category.items.map((item) => (
              <Card key={item.name} variant="outlined" sx={{ '&:hover': { borderColor: 'primary.main' } }}>
                <CardActionArea onClick={() => navigate(item.path)} sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 2 }}>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: 700, fontFamily: 'monospace', color: 'primary.main', mb: 0.5 }}
                    >
                      {item.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.4 }}>
                      {item.description}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
