import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' 
import APP from './app.jsx'
import {UserProvider} from './UserContext.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider>
        <APP />
      </UserProvider>
    </BrowserRouter>

  </StrictMode>,
)
