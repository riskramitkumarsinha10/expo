import React from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App.jsx';
import Index from './pages/Index';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DashLayout from './pages/DashLayout';
import NotFound from './pages/NotFound';
import Payment from './pages/Payment';
import Membership from './pages/Membership';
import BookFlight from './pages/BookFlight.jsx';
import FlightResults from './pages/FlightResults.jsx'; 
import BookTrain from './pages/BookTrain.jsx';
import TrainResults from './pages/TrainResults.jsx';
import BookHotel from './pages/BookHotel.jsx';
import HotelResults from './pages/HotelResults.jsx';
import HotelDetails from './pages/HotelDetails.jsx';
import PackageDetails from './pages/PackageDetails.jsx';
import PrivateRoute from './components/PrivateRoute.jsx'; // 1. IMPORT THE NEW COMPONENT
import './index.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Index /> },
      { path: 'login', element: <Login /> },
      { path: 'signup', element: <Signup /> },
      
      // 2. WRAP THE DASHBOARD ROUTE WITH THE PRIVATE ROUTE COMPONENT
      { 
        path: 'dashboard/*', 
        element: (
          <PrivateRoute>
            <DashLayout />
          </PrivateRoute>
        ) 
      },

      { path: 'payment', element: <Payment /> },
      { path: 'membership', element: <Membership /> },
      { path: 'book-flight', element: <BookFlight /> },
      { path: 'book-flight/results', element: <FlightResults /> }, 
      { path: 'book-train', element: <BookTrain /> },
      { path: 'book-train/results', element: <TrainResults /> },
      { path: 'book-hotel', element: <BookHotel /> },
      { path: 'book-hotel/results', element: <HotelResults /> },
      { path: 'hotel/:hotelId', element: <HotelDetails /> },
      { path: 'package/:id', element: <PackageDetails /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);