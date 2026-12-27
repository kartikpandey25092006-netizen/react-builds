import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './index.css'
import Github, { githubloader } from './components/Github/Github'
import Home from './components/Home/Home'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import Layout from './Layout'
import { createBrowserRouter } from 'react-router-dom'
import User from './components/User/user'
const router = createBrowserRouter([{
  path: "/",element: <Layout />,
   children: [
    {path: "/", element: <Home/>}, 
    {path: "/about", element: <About />}, 
    {path: "/contact", element: <Contact />},
    {path: "/github", element: <Github/>, loader: githubloader},
    {path: "/user/:userid", element: <User/>}
  ]
}]) ; 
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
  