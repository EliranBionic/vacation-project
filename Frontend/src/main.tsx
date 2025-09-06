import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { Layout } from './Components/LayoutArea/Layout/Layout.tsx'
import './index.css'
import { store } from './Redux/Store.ts'
import { interceptor } from './Utils/Interceptor.ts'

//Create interceptor once:

interceptor.create();
createRoot(document.getElementById('root')!).render(
    //   <StrictMode>
    //     <App />
    //   </StrictMode>,

    <BrowserRouter>
        <Provider store={store}>
            <Layout />
        </Provider>
    </BrowserRouter>
)
