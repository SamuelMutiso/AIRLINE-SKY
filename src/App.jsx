import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Bookings from './pages/Bookings';
import Profile from './pages/Profile'; 

/**
 * APP COMPONENT (The Routing Engine)
 * Purpose: Defines the navigation paths for the Single Page Application (SPA).
 */
export default function App() {
  return (
    <Routes>
      {/* PARENT ROUTE: MainLayout
          This route acts as a wrapper. Every child route inside it will 
          automatically inherit the Sidebar/Navbar defined in MainLayout.
      */}
      <Route path="/" element={<MainLayout />}>
        
        {/* INDEX ROUTE: Home
            The 'index' prop tells the router to show this component by default
             when the user first lands on the base URL ("/").
        */}
        <Route index element={<Home />} />

        {/* NESTED ROUTES:
            These paths are appended to the parent path. 
            Example: 'bookings' becomes yourdomain.com/bookings
        */}
        <Route path="bookings" element={<Bookings />} />
        
        {/* PROFILE ROUTE: Connected to the Identity module */}
        <Route path="profile" element={<Profile />} /> 

        {/* FALLBACK (404) ROUTE: 
            The '*' is a wildcard. If a user types a URL that doesn't exist,
            this route catches it to prevent a blank screen.
        */}
        <Route path="*" element={<div className="p-20 text-center font-black">404 - SKY LOST</div>} />
      </Route>
    </Routes>
  );
}