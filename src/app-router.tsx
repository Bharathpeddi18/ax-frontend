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
import { useContext, useEffect, useState } from "react";
import { apiFetch } from "./services/api-fetch";
import { pageLoaderGContext } from "./contexts/pageloader-g-context";
import { userContext } from "./contexts/user-context";
import Login from "./components/login/login";
import AppBanner from "./components/app-banner/app-banner";

export const AppRouter = () => {
    const { userData, setUserData } = useContext(userContext)
    const { setIsLoadingG } = useContext(pageLoaderGContext)
    const [ isAuthChecking, setIsAuthChecking ] = useState(true)


    // region Me
    useEffect(() => {
        const fetchCurrentUser = async () => {
            setIsLoadingG(true)
            try{
                const response = await apiFetch("/auth/me", { method: "GET" })
                const responseJSON = await response.json()
                if (!responseJSON?.success) {
                    setUserData(null);
                } else {
                    setUserData(responseJSON.data);
                    console.log('Me fetching successful: ', responseJSON.data)
                }
            }
            catch(error: unknown){
                console.log('Failed to fetch current user: ', error)
                setUserData(null)
            }
            finally{
                setIsLoadingG(false)
                setIsAuthChecking(false)
            }
        }
        fetchCurrentUser();
    }, [])

    if(isAuthChecking){
        return <AppBanner />
    }


    if(!userData){
        return(
            <>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="*" element={<Navigate to='/login' replace/>} />
            </Routes>
            </>
        )
    }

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
                <Route path="/login" element={<Navigate to="/" replace />} />
            </Routes>
            </PageWrapper>
            <Footer />
            <Chat />
        </>
    )
}