import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import DashboardStudentPage from './app/dashboard-student/page';
import CreateStudentPage from './app/create-student/page';
import StudentSubmissionsPage from './app/list-student/page';
import SettingsPage from './app/settings/page';
import Footer from './layout/ax-footer/ax-footer';
import Header from './layout/ax-header/ax-header';
import Menu from './layout/ax-menu/ax-menu';
import PageWrapper from './layout/ax-page-wrapper/ax-page-wrapper';
import Chat from './ai/chat/chat';
import AXPageNotFound from './ax-reusable-components/ax-page-not-found';

export const AppRouter = () => {
    return(
        <>
            <Menu />
            <Header />
            <PageWrapper>
            <Routes>
                <Route path="/" element={<DashboardStudentPage />} />
                <Route path="/dashboard-student" element={<DashboardStudentPage />} />
                <Route path="/create-student" element={<CreateStudentPage />} />
                <Route path="/list-student" element={<StudentSubmissionsPage />} />
                <Route path="/settings" element={<SettingsPage />} />

                <Route path='/page-not-found' element={<AXPageNotFound />} />
                <Route path="*" element={<Navigate to="/page-not-found" replace />} />
            </Routes>
            </PageWrapper>
            <Footer />
            <Chat />
        </>
    )
}