# 공통 컴포넌트 리스트

> 보편적인 개발 구조에서 사용하는 UI 컴포넌트 기준표  
> ✅ 완료 / ⬜ 미완료

---

## 입력 (Input)

| 상태 | 컴포넌트 | 설명 |
|------|----------|------|
| ✅ | `BaseButton` | variant, size, loading 상태, onClick 재정의 |
| ✅ | `BaseTextField` | onChange → `(value: string) => void` 단순화, 에러 상태 |
| ✅ | `BaseSelect` | 옵션 타입 정의, onChange 재정의 |
| ✅ | `BaseCheckbox` | checked/onChange 재정의 |
| ✅ | `BaseRadioGroup` | 옵션 기반 렌더링, onChange 재정의 |
| ✅ | `BaseSwitch` | on/off toggle, onChange 재정의 |
| ✅ | `BaseTextarea` | rows, maxLength, onChange 재정의 |
| ✅ | `BaseAutocomplete` | 검색 + 선택, onSelect 재정의 |
| ✅ | `BaseDatePicker` | 날짜 선택, onChange → `(date: string) => void` |
| ✅ | `BaseFileUpload` | 파일 선택, onFileChange 재정의, accept/multiple 지원 |

---

## 데이터 표시 (Display)

| 상태 | 컴포넌트 | 설명 |
|------|----------|------|
| ✅ | `BaseTable` | columns 설정 기반, onRowClick, onSort, onSelectionChange |
| ✅ | `BasePagination` | 페이지/사이즈 변경, onChange 재정의 |
| ✅ | `BaseCard` | 클릭 가능 여부, onClick 재정의 |
| ✅ | `BaseBadge` | 숫자/텍스트 뱃지 |
| ✅ | `BaseChip` | 태그, 삭제 가능 여부, onDelete 재정의 |
| ✅ | `BaseTooltip` | 텍스트/컴포넌트 툴팁 |
| ✅ | `BaseAvatar` | 이미지/이니셜 기반 |
| ✅ | `BaseSkeleton` | 로딩 플레이스홀더 |
| ✅ | `BaseEmptyState` | 데이터 없음 상태 표시 |
| ✅ | `BaseProgressBar` | 진행률 표시 |

---

## 레이아웃 (Layout)

| 상태 | 컴포넌트 | 설명 |
|------|----------|------|
| ✅ | `BaseLayout` | AppBar + Sidebar + Content 구조 |
| ✅ | `BasePageHeader` | 페이지 제목 + 액션 버튼 영역 |
| ✅ | `BaseSidebar` | 접힘/펼침, 메뉴 트리 |
| ✅ | `BaseTabs` | 탭 전환, onChange 재정의 |
| ✅ | `BaseAccordion` | 접힘/펼침, onChange 재정의 |
| ✅ | `BaseBreadcrumb` | 경로 표시, onNavigate 재정의 |
| ✅ | `BaseDivider` | 수평/수직 구분선 |

---

## 피드백 (Feedback)

| 상태 | 컴포넌트 | 설명 |
|------|----------|------|
| ✅ | `BaseModal` | onClose, onConfirm 표준화 |
| ✅ | `BaseConfirmDialog` | 확인/취소 다이얼로그, onConfirm/onCancel |
| ✅ | `BaseAlert` | success/warning/error/info 타입 |
| ✅ | `BaseToast` | 자동 닫힘 알림 (Snackbar 기반) |
| ✅ | `BaseSpinner` | 로딩 스피너, 전체 화면 오버레이 옵션 |

---

## 폼 (Form)

| 상태 | 컴포넌트 | 설명 |
|------|----------|------|
| ✅ | `BaseForm` | onSubmit 래핑, validation 연동 |
| ✅ | `BaseFormField` | Label + Input + ErrorMessage 묶음 |
| ✅ | `BaseSearchBar` | 검색 입력 + 버튼, onSearch 재정의 |

---

## 네비게이션 (Navigation)

| 상태 | 컴포넌트 | 설명 |
|------|----------|------|
| ✅ | `BaseMenu` | 드롭다운 메뉴, onSelect 재정의 |
| ✅ | `BaseStepper` | 단계 표시, 수평/수직, onStepChange |

---

## 진행 현황

- 전체: 35개
- 완료: 35개
- 미완료: 0개

---

## 샘플 페이지 URL

> `npm start` 실행 후 아래 URL에서 각 컴포넌트의 이벤트 동작을 확인할 수 있습니다.  
> 기준 주소: `http://localhost:3000`

### 입력 (Input)

| 컴포넌트 | URL |
|----------|-----|
| `BaseButton` | `/sample/button` |
| `BaseTextField` | `/sample/textfield` |
| `BaseSelect` | `/sample/select` |
| `BaseCheckbox` | `/sample/checkbox` |
| `BaseRadioGroup` | `/sample/radiogroup` |
| `BaseSwitch` | `/sample/switch` |
| `BaseTextarea` | `/sample/textarea` |
| `BaseAutocomplete` | `/sample/autocomplete` |
| `BaseDatePicker` | `/sample/datepicker` |
| `BaseFileUpload` | `/sample/fileupload` |

### 데이터 표시 (Display)

| 컴포넌트 | URL |
|----------|-----|
| `BaseTable` | `/sample/table` |
| `BasePagination` | `/sample/pagination` |
| `BaseCard` | `/sample/card` |
| `BaseBadge` | `/sample/badge` |
| `BaseChip` | `/sample/chip` |
| `BaseTooltip` | `/sample/tooltip` |
| `BaseAvatar` | `/sample/avatar` |
| `BaseSkeleton` | `/sample/skeleton` |
| `BaseEmptyState` | `/sample/emptystate` |
| `BaseProgressBar` | `/sample/progressbar` |

### 레이아웃 (Layout)

| 컴포넌트 | URL |
|----------|-----|
| `BaseLayout` | `/sample/layout` |
| `BasePageHeader` | `/sample/pageheader` |
| `BaseSidebar` | `/sample/sidebar` |
| `BaseTabs` | `/sample/tabs` |
| `BaseAccordion` | `/sample/accordion` |
| `BaseBreadcrumb` | `/sample/breadcrumb` |
| `BaseDivider` | `/sample/divider` |

### 피드백 (Feedback)

| 컴포넌트 | URL |
|----------|-----|
| `BaseModal` | `/sample/modal` |
| `BaseConfirmDialog` | `/sample/confirmdialog` |
| `BaseAlert` | `/sample/alert` |
| `BaseToast` | `/sample/toast` |
| `BaseSpinner` | `/sample/spinner` |

### 폼 (Form)

| 컴포넌트 | URL |
|----------|-----|
| `BaseForm` | `/sample/form` |
| `BaseFormField` | `/sample/formfield` |
| `BaseSearchBar` | `/sample/searchbar` |

### 네비게이션 (Navigation)

| 컴포넌트 | URL |
|----------|-----|
| `BaseMenu` | `/sample/menu` |
| `BaseStepper` | `/sample/stepper` |

---

## 파일 구조

```
front-end/src/
├── components/
│   ├── BaseAccordion.tsx
│   ├── BaseAlert.tsx
│   ├── BaseAutocomplete.tsx
│   ├── BaseAvatar.tsx
│   ├── BaseBadge.tsx
│   ├── BaseBreadcrumb.tsx
│   ├── BaseButton.tsx
│   ├── BaseCard.tsx
│   ├── BaseCheckbox.tsx
│   ├── BaseChip.tsx
│   ├── BaseConfirmDialog.tsx
│   ├── BaseDatePicker.tsx
│   ├── BaseDivider.tsx
│   ├── BaseEmptyState.tsx
│   ├── BaseFileUpload.tsx
│   ├── BaseForm.tsx
│   ├── BaseFormField.tsx
│   ├── BaseLayout.tsx
│   ├── BaseMenu.tsx
│   ├── BaseModal.tsx
│   ├── BasePageHeader.tsx
│   ├── BasePagination.tsx
│   ├── BaseProgressBar.tsx
│   ├── BaseRadioGroup.tsx
│   ├── BaseSearchBar.tsx
│   ├── BaseSelect.tsx
│   ├── BaseSidebar.tsx
│   ├── BaseSkeleton.tsx
│   ├── BaseSpinner.tsx
│   ├── BaseStepper.tsx
│   ├── BaseSwitch.tsx
│   ├── BaseTable.tsx
│   ├── BaseTabs.tsx
│   ├── BaseTextarea.tsx
│   ├── BaseTextField.tsx
│   └── BaseToast.tsx
└── pages/sample/
    ├── BaseAccordionSample.tsx
    ├── BaseAlertSample.tsx
    ├── BaseAutocompleteSample.tsx
    ├── BaseAvatarSample.tsx
    ├── BaseBadgeSample.tsx
    ├── BaseBreadcrumbSample.tsx
    ├── BaseButtonSample.tsx
    ├── BaseCardSample.tsx
    ├── BaseCheckboxSample.tsx
    ├── BaseChipSample.tsx
    ├── BaseConfirmDialogSample.tsx
    ├── BaseDatePickerSample.tsx
    ├── BaseDividerSample.tsx
    ├── BaseEmptyStateSample.tsx
    ├── BaseFileUploadSample.tsx
    ├── BaseFormFieldSample.tsx
    ├── BaseFormSample.tsx
    ├── BaseLayoutSample.tsx
    ├── BaseMenuSample.tsx
    ├── BaseModalSample.tsx
    ├── BasePageHeaderSample.tsx
    ├── BasePaginationSample.tsx
    ├── BaseProgressBarSample.tsx
    ├── BaseRadioGroupSample.tsx
    ├── BaseSearchBarSample.tsx
    ├── BaseSelectSample.tsx
    ├── BaseSidebarSample.tsx
    ├── BaseSkeletonSample.tsx
    ├── BaseSpinnerSample.tsx
    ├── BaseStepperSample.tsx
    ├── BaseSwitchSample.tsx
    ├── BaseTableSample.tsx
    ├── BaseTabsSample.tsx
    ├── BaseTextareaSample.tsx
    ├── BaseTextFieldSample.tsx
    ├── BaseToastSample.tsx
    └── BaseTooltipSample.tsx
```
