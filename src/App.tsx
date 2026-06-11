import { BrowserRouter } from 'react-router'
import './App.css'
import { Router } from './Router'
import { Provider } from 'react-redux';
import { store } from './store/store';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { VaultSessionProvider } from './context/VaultSessionContext';
import 'react-phone-input-2/lib/style.css'

function App() {
  const basename = import.meta.env.PROD ? import.meta.env.VITE_BASENAME : "/";
  return (
    <>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <Provider store={store}>
        <BrowserRouter basename={basename}>
          <VaultSessionProvider>
            <Router />
          </VaultSessionProvider>
        </BrowserRouter>
      </Provider>
    </GoogleOAuthProvider>
    </>
  )
} 



export default App
