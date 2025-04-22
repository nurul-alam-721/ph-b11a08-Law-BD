import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './main.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Home from './Components/Home/Home';
import Root from './Root/Root';
import Blogs from './Components/Blogs/Blogs';
import LawyerDetails from './Components/LawyerDetails/LawyerDetails';
import Bookings from './Components/Bookings/Bookings';
const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        path: '/',
        loader: () => fetch('/lawyersData.json').then(res => res.json()),
        Component: Home
      },    
      {
        path: '/blogs', loader: (()=>fetch('BlogsQuestion.json')), Component: Blogs
      },
      {
        path: '/details/:id', loader: (()=>fetch('lawyersData.json')), Component: LawyerDetails
      },
      {
        path: '/bookings', Component: Bookings
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);