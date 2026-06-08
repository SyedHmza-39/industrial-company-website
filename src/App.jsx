import { useState } from 'react'
import './App.css'
import Header from './Component/Header'
import Home from './Component/Home/Home'
import Footer from './Component/Footer'

import About from './Component/About/About'
import Solution from './Component/Solutions/Solution'
import Blog from './Component/Blog/Blog'
import { createBrowserRouter, Outlet, RouterProvider } from 'react-router' // Fixed import

function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}

function App() {
  const routes = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,  // Changed from Component to element
      children: [
        {
          path: "/",
          element: <Home />  // Changed from Component to element
        },
        {
          path: "About",
          element: <About />  // Changed from Component to element
        },
        {
          path: "Solutions",
          element: <Solution />  // Changed from Component to element
        },
        {
          path: "Blog",
          element: <Blog />  // Changed from Component to element
        },
      ]
    }
  ])
  
  return (
    <RouterProvider router={routes} />
  )
}

export default App