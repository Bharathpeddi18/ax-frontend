import './assets/css/index.css';
import './app/layout.css';

import ServiceWorker from './services/service-worker';
import { userContext } from './contexts/user-context';
import { AppRouter } from './app-router';
import { useContext, useEffect } from 'react';
import { apiFetch } from './services/api-fetch';
import { pageLoaderGContext } from './contexts/pageloader-g-context';
import AXPageLoader from './ax-reusable-components/ax-page-loader/ax-page-loader';
import Login from './components/login/login';

export function App() {
  const { userData,setUserData } = useContext(userContext)
  const { isLoadingG, setIsLoadingG } = useContext(pageLoaderGContext)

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
        }
      }
      catch(error: unknown){
        console.log('Failed to fetch current user: ', error)
        setUserData(null)
      }
      finally{
        setIsLoadingG(false)
      }
    }
    fetchCurrentUser();
  }, []);

  return (
    <>
    <ServiceWorker />
      {isLoadingG ? <AXPageLoader/> : null}
      {!userData ? <Login/> :
        <>
          <div className="ax-app-layout">
            <AppRouter />
          </div>
        </>
      }
    </>
  );
}

export default App;
