import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './main.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Home from './Components/Home/Home';
import Root from './Root/Root';
import Blogs from './Components/Blogs/Blogs';
const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true, path: '/', Component: Home
      },
      {
        path: 'blogs', Component: Blogs
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);