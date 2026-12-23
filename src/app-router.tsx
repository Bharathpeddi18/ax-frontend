import { Navigate, Route, Routes } from "react-router-dom"
import Footer from './layout/ax-footer/ax-footer';
import Header from './layout/ax-header/ax-header';
import Menu from './layout/ax-menu/ax-menu';
import PageWrapper from './layout/ax-page-wrapper/ax-page-wrapper';
import Chat from './ai/chat/chat';
import { useContext, useEffect, useState } from "react";
import { apiFetch } from "./services/api-fetch";
import { pageLoaderGContext } from "./contexts/pageloader-g-context";
import { userContext } from "./contexts/user-context";
import Login from "./components/login/login";
import AppBanner from "./components/app-banner/app-banner";
import AXPageNotFound from "./reusables/ax-page-not-found";
import { Dashboard } from "./pages/dashboard/page";
import { Create } from "./pages/create/page";
import { List } from "./pages/list/page";
import { Settings } from "./pages/settings/page";
import { KEYS_ROUTER } from "./constants/keys-routes";
import { Announcements } from "./pages/announcements/page";
import { Calendar } from "./pages/calendar/calendar";
import { KnowledgeArticles } from "./pages/knowledge-articles/page";
import { PointsOfContacts } from "./pages/point-of-contacts/page";
import { PolicyMemosGuidelines } from "./pages/policy-memos-guidelines/page";
import { QuickLinks } from "./pages/quick-links/page";
import { QuestionAndAnswers } from "./pages/question-and-answers/page";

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
                <Route path={KEYS_ROUTER.LOGIN} element={<Login />} />
                <Route path={KEYS_ROUTER.UNKNOWN} element={<Navigate to={KEYS_ROUTER.LOGIN} replace/>} />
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

                <Route path={KEYS_ROUTER.UNKNOWN} element={<Navigate to={KEYS_ROUTER.PAGE_NOT_FOUND} replace />} />
                <Route path={KEYS_ROUTER.LOGIN} element={<Navigate to={KEYS_ROUTER.HOME} replace />} />

                <Route path={KEYS_ROUTER.HOME} element={<Dashboard />} />
                <Route path={KEYS_ROUTER.HOME_STUDENT} element={<Dashboard />} />
                <Route path={KEYS_ROUTER.DASHBOARD_STUDENT} element={<Dashboard />} />
                <Route path={KEYS_ROUTER.CREATE_STUDENT} element={<Create />} />
                <Route path={KEYS_ROUTER.LIST_STUDENT} element={<List />} />
                
                <Route path={KEYS_ROUTER.ANNOUNCEMENTS} element={<Announcements />} />
                <Route path={KEYS_ROUTER.CALENDAR} element={<Calendar />} />
                <Route path={KEYS_ROUTER.KNOWLEDGE_ARTICLES} element={<KnowledgeArticles />} />
                <Route path={KEYS_ROUTER.POINT_OF_CONTACTS} element={<PointsOfContacts />} />
                <Route path={KEYS_ROUTER.POLICY_MEMOS_AND_GUIDELINES} element={<PolicyMemosGuidelines />} />
                <Route path={KEYS_ROUTER.QUICK_LINKS} element={<QuickLinks/>} />
                <Route path={KEYS_ROUTER.QUESTION_AND_ANSWERS} element={<QuestionAndAnswers/>} />

                <Route path={KEYS_ROUTER.SETTINGS} element={<Settings />} />
                
                <Route path={KEYS_ROUTER.PAGE_NOT_FOUND} element={<AXPageNotFound />} />
            </Routes>
            </PageWrapper>
            <Footer />
            <Chat />
        </>
    )
}