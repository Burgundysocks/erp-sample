import { createTheme, CssBaseline, ThemeProvider } from '@mui/material';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import MainFrameLayout from './components/MainFrameLayout';
import PostDetailPage from './pages/PostDetailPage';
import PostFormPage from './pages/PostFormPage';
import PostListPage from './pages/PostListPage';
import BoardPage from './pages/app/BoardPage';
import DashboardPage from './pages/app/DashboardPage';
import InventoryPage from './pages/app/InventoryPage';
import OrderPage from './pages/app/OrderPage';
import ReportPage from './pages/app/ReportPage';
import SampleListPage from './pages/app/SampleListPage';
import SettingsPage from './pages/app/SettingsPage';
import UserPage from './pages/app/UserPage';
import BaseAccordionSample from './pages/sample/BaseAccordionSample';
import BaseAlertSample from './pages/sample/BaseAlertSample';
import BaseAutocompleteSample from './pages/sample/BaseAutocompleteSample';
import BaseAvatarSample from './pages/sample/BaseAvatarSample';
import BaseBadgeSample from './pages/sample/BaseBadgeSample';
import BaseBreadcrumbSample from './pages/sample/BaseBreadcrumbSample';
import BaseButtonSample from './pages/sample/BaseButtonSample';
import BaseCardSample from './pages/sample/BaseCardSample';
import BaseCheckboxSample from './pages/sample/BaseCheckboxSample';
import BaseChipSample from './pages/sample/BaseChipSample';
import BaseConfirmDialogSample from './pages/sample/BaseConfirmDialogSample';
import BaseDatePickerSample from './pages/sample/BaseDatePickerSample';
import BaseDividerSample from './pages/sample/BaseDividerSample';
import BaseEmptyStateSample from './pages/sample/BaseEmptyStateSample';
import BaseFileUploadSample from './pages/sample/BaseFileUploadSample';
import BaseFormFieldSample from './pages/sample/BaseFormFieldSample';
import BaseFormSample from './pages/sample/BaseFormSample';
import BaseLayoutSample from './pages/sample/BaseLayoutSample';
import BaseMenuSample from './pages/sample/BaseMenuSample';
import BaseModalSample from './pages/sample/BaseModalSample';
import BasePageHeaderSample from './pages/sample/BasePageHeaderSample';
import BasePaginationSample from './pages/sample/BasePaginationSample';
import BaseProgressBarSample from './pages/sample/BaseProgressBarSample';
import BaseRadioGroupSample from './pages/sample/BaseRadioGroupSample';
import BaseSearchBarSample from './pages/sample/BaseSearchBarSample';
import BaseSelectSample from './pages/sample/BaseSelectSample';
import BaseSidebarSample from './pages/sample/BaseSidebarSample';
import BaseSkeletonSample from './pages/sample/BaseSkeletonSample';
import BaseSpinnerSample from './pages/sample/BaseSpinnerSample';
import BaseStepperSample from './pages/sample/BaseStepperSample';
import BaseSwitchSample from './pages/sample/BaseSwitchSample';
import BaseTableSample from './pages/sample/BaseTableSample';
import BaseTabsSample from './pages/sample/BaseTabsSample';
import BaseTextareaSample from './pages/sample/BaseTextareaSample';
import BaseTextFieldSample from './pages/sample/BaseTextFieldSample';
import BaseToastSample from './pages/sample/BaseToastSample';
import BaseTooltipSample from './pages/sample/BaseTooltipSample';

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
  },
  typography: {
    fontFamily: '"Noto Sans KR", "Roboto", sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          {/* ── 루트 → /app 리다이렉트 ── */}
          <Route path="/" element={<Navigate to="/app" replace />} />

          {/* ── 메인 앱 (MainFrame 레이아웃) ── */}
          <Route path="/app" element={<MainFrameLayout />}>
            <Route index element={<Navigate to="/app/dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="order"     element={<OrderPage />} />
            <Route path="inventory" element={<InventoryPage />} />
            <Route path="report"    element={<ReportPage />} />
            <Route path="user"      element={<UserPage />} />
            <Route path="board"     element={<BoardPage />} />
            <Route path="settings"  element={<SettingsPage />} />

            {/* ── 컴포넌트 샘플 ── */}
            <Route path="sample"              element={<SampleListPage />} />
            <Route path="sample/button"       element={<BaseButtonSample />} />
            <Route path="sample/textfield"    element={<BaseTextFieldSample />} />
            <Route path="sample/select"       element={<BaseSelectSample />} />
            <Route path="sample/checkbox"     element={<BaseCheckboxSample />} />
            <Route path="sample/radiogroup"   element={<BaseRadioGroupSample />} />
            <Route path="sample/switch"       element={<BaseSwitchSample />} />
            <Route path="sample/textarea"     element={<BaseTextareaSample />} />
            <Route path="sample/autocomplete" element={<BaseAutocompleteSample />} />
            <Route path="sample/datepicker"   element={<BaseDatePickerSample />} />
            <Route path="sample/fileupload"   element={<BaseFileUploadSample />} />
            <Route path="sample/table"        element={<BaseTableSample />} />
            <Route path="sample/pagination"   element={<BasePaginationSample />} />
            <Route path="sample/card"         element={<BaseCardSample />} />
            <Route path="sample/badge"        element={<BaseBadgeSample />} />
            <Route path="sample/chip"         element={<BaseChipSample />} />
            <Route path="sample/tooltip"      element={<BaseTooltipSample />} />
            <Route path="sample/avatar"       element={<BaseAvatarSample />} />
            <Route path="sample/skeleton"     element={<BaseSkeletonSample />} />
            <Route path="sample/emptystate"   element={<BaseEmptyStateSample />} />
            <Route path="sample/progressbar"  element={<BaseProgressBarSample />} />
            <Route path="sample/layout"       element={<BaseLayoutSample />} />
            <Route path="sample/pageheader"   element={<BasePageHeaderSample />} />
            <Route path="sample/sidebar"      element={<BaseSidebarSample />} />
            <Route path="sample/tabs"         element={<BaseTabsSample />} />
            <Route path="sample/accordion"    element={<BaseAccordionSample />} />
            <Route path="sample/breadcrumb"   element={<BaseBreadcrumbSample />} />
            <Route path="sample/divider"      element={<BaseDividerSample />} />
            <Route path="sample/modal"        element={<BaseModalSample />} />
            <Route path="sample/confirmdialog" element={<BaseConfirmDialogSample />} />
            <Route path="sample/alert"        element={<BaseAlertSample />} />
            <Route path="sample/toast"        element={<BaseToastSample />} />
            <Route path="sample/spinner"      element={<BaseSpinnerSample />} />
            <Route path="sample/form"         element={<BaseFormSample />} />
            <Route path="sample/formfield"    element={<BaseFormFieldSample />} />
            <Route path="sample/searchbar"    element={<BaseSearchBarSample />} />
            <Route path="sample/menu"         element={<BaseMenuSample />} />
            <Route path="sample/stepper"      element={<BaseStepperSample />} />
          </Route>

          {/* ── 게시판 (별도 Layout) ── */}
          <Route element={<Layout />}>
            <Route path="/posts/new"      element={<PostFormPage />} />
            <Route path="/posts/:id"      element={<PostDetailPage />} />
            <Route path="/posts/:id/edit" element={<PostFormPage />} />
            <Route path="/posts"          element={<PostListPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
