import './assets/css/index.css';
import './app/layout.css';

import { Navigate, Route, Routes } from 'react-router-dom';
import ServiceWorker from './services/service-worker';
import { UserContextProvider } from './contexts/user-context';
import Footer from './layout/ax-footer/ax-footer';
import Header from './layout/ax-header/ax-header';
import Menu from './layout/ax-menu/ax-menu';
import PageWrapper from './layout/ax-page-wrapper/ax-page-wrapper';
import Login from './components/login/login';
import DashboardStudentPage from './app/dashboard-student/page';
import CreateStudentPage from './app/create-student/page';
import StudentSubmissionsPage from './app/list-student/page';
import SettingsPage from './app/settings/page';
import Chat from './ai/chat/chat';

export function App() {
  return (
    <>
      <ServiceWorker />
      <UserContextProvider>
        <div className="ax-app-layout">
          <Menu />
          <Header />
          <PageWrapper>
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard-student" element={<DashboardStudentPage />} />
              <Route path="/create-student" element={<CreateStudentPage />} />
              <Route path="/list-student" element={<StudentSubmissionsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </PageWrapper>
          <Footer />
          <Chat />
        </div>
      </UserContextProvider>
    </>
  );
}

export default App;
