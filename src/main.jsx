import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Product from './pages/Product.jsx';
import Layout from './components/Layout.jsx';
import { store } from './app/Store.js';
import { Provider } from 'react-redux';
const router=createBrowserRouter([
  {path:"/",element:<Layout/>,
    children:[
      {path:"/",element:<Home/>},
      {path:"/about",element:<About/>},
      {path:"/product",element:<product/>},
      {path:"/cart",element:<cart/>}
    ]   
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
       <RouterProvider router={router}/>
    </Provider>
   
   
   
  </StrictMode>,
)
