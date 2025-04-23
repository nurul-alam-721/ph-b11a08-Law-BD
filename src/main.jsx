
import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './main.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Blogs from './Components/Blogs/Blogs';
import LawyerDetails from './Components/LawyerDetails/LawyerDetails';
import Bookings from './Components/Bookings/Bookings';
import Root from './Root/Root';
import Home from './Components/Home/Home'
import Error from './Error/Error';


const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: Error,
    children: [
      {
        index: true,
        loader: () => fetch('/lawyersData.json').then(res => res.json()),
        Component: Home
      },
      {
        path: '/blogs',
        loader: () => fetch('/BlogsQuestion.json').then(res => res.json()),
        Component: Blogs
      },
      {
        path: '/details/:id',
        loader: () => fetch('/lawyersData.json').then(res => res.json()),
        Component: LawyerDetails,
      },
      {
        path: '/bookings',
        Component: Bookings
      },
      {
        path: '/*',
        Component: Error
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);