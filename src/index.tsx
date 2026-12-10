import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { UserContextProvider } from './contexts/user-context';
import { PageLoaderGContextProvider } from './contexts/pageloader-g-context';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>  
        <UserContextProvider>
          <PageLoaderGContextProvider>
            <App />
          </PageLoaderGContextProvider>
        </UserContextProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>
);
