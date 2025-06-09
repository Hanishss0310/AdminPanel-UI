import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Logo from './components/Images/Logo4.png'; 
import { Link } from 'react-router-dom'; // Keep Link for navigation
import DashIndex from './components/Pages/Dashboard/DashIndex';
import AddFruitForm from './components/Pages/AddFruits/AddFruitsForm';
import OrderDetailsTable from './components/Pages/Orders/OrderDetailsTable';
import BannerUpload from './components/Pages/Banner/BannerUpload';
import EmailTable from './components/Pages/NewsLetter/EmailTabel';
import UserTable from './components/Pages/Members/UserTabel'; // Assuming this is the correct import for MembersIndex
const DashboardIcon = () => (
  <svg
    className="mr-3 size-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m0 0l-7 7m7-7v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
    ></path>
  </svg>
);

// Credit Card Icon (CiCreditCard1 equivalent)
const CreditCardIcon = () => (
  <svg
    className="mr-3 size-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
    ></path>
  </svg>
);

// Newspaper Icon (IoNewspaperOutline equivalent)
const NewspaperIcon = () => (
  <svg
    className="mr-3 size-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-3m-11 0h7"
    ></path>
  </svg>
);

// Event Available Icon (MdOutlineEventAvailable equivalent)
const EventAvailableIcon = () => (
  <svg
    className="mr-3 size-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2zm7-7v4m0 0l-2-2m2 2l2-2"
    ></path>
  </svg>
);

// Pencil Icon (LuPencil equivalent)
const PencilIcon = () => (
  <svg
    className="mr-3 size-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
    ></path>
  </svg>
);

// People Icon (IoPeopleOutline equivalent)
const PeopleIcon = () => (
  <svg
    className="mr-3 size-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M17 20v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M10 9a4 4 0 100-8 4 4 0 000 8zm7 0a4 4 0 100-8 4 4 0 000 8zm-7 0h.01M17 0h.01"
    ></path>
  </svg>
);


/**
 * Sidebar Component
 * Renders a responsive navigation sidebar.
 * On small screens, it functions as a hamburger menu, sliding in and out.
 * On large screens, it's always visible.
 *
 * @param {object} props - Component props.
 * @param {boolean} props.isOpen - Controls the visibility of the sidebar (true for open, false for closed).
 * @param {function} props.toggleSidebar - Function to toggle the sidebar's open/closed state.
 */
function Sidebar({ isOpen, toggleSidebar }) {
  return (
    <>
      {/* Overlay for mobile when sidebar is open */}
      {/* This creates a semi-transparent background that closes the sidebar when clicked */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={toggleSidebar}
          aria-label="Close sidebar"
        ></div>
      )}

      {/* Sidebar container */}
      <div
        className={`
          fixed top-0 left-0 h-full bg-transparent backdrop-filter backdrop-blur-md text-gray-800 w-64 p-5 z-50
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:static lg:h-auto lg:w-64 lg:p-5 lg:bg-transparent lg:backdrop-filter lg:backdrop-blur-md lg:flex-shrink-0
          lg:flex lg:flex-col lg:items-start
        `}
      >
        {/* Close button for mobile sidebar */}
        <div className="flex justify-end lg:hidden mb-4">
          <button
            onClick={toggleSidebar}
            className="text-gray-800 text-3xl focus:outline-none hover:text-gray-600" // Changed color to gray-800
            aria-label="Close menu"
          >
            &times;
          </button>
        </div>

        {/* Navigation list */}
        <ul className="space-y-2 mt-8 lg:mt-0 lg:space-y-1 w-full"> {/* Added w-full here */}
          {/* Dashboard Link */}
          <li>
            <Link to="/DashIndex" onClick={toggleSidebar} className="block w-full"> {/* Added block w-full */}
              <button className="flex items-center w-full py-2 px-4 rounded-lg hover:bg-gray-200 hover:text-black transition-colors duration-200 text-gray-800 justify-start text-sm"> {/* Adjusted colors to gray-800 and hover to black */}
                <DashboardIcon /> {/* Using inline SVG */}
                Dashboard
              </button>
            </Link>
          </li>

          {/* Donation Requests Link */}
          <li>
            <Link to="/AddFruitForm" onClick={toggleSidebar} className="block w-full"> {/* Added block w-full */}
              <button className="flex items-center w-full py-2 px-4 rounded-lg hover:bg-gray-200 hover:text-black transition-colors duration-200 text-gray-800 justify-start text-sm"> {/* Adjusted colors to gray-800 and hover to black */}
                <CreditCardIcon /> {/* Using inline SVG */}
                Add products
              </button>
            </Link>
          </li>

          {/* Registration Requests Link */}
          <li>
            <Link to="/OrderDetailsTable" onClick={toggleSidebar} className="block w-full"> {/* Added block w-full */}
              <button className="flex items-center w-full py-2 px-4 rounded-lg hover:bg-gray-200 hover:text-black transition-colors duration-200 text-gray-800 justify-start text-sm"> {/* Adjusted colors to gray-800 and hover to black */}
                <NewspaperIcon /> {/* Using inline SVG */}
                Orders placed
              </button>
            </Link>
          </li>

          {/* Post Events Link */}
          <li>
            <Link to="/BannerUpload" onClick={toggleSidebar} className="block w-full"> {/* Added block w-full */}
              <button className="flex items-center w-full py-2 px-4 rounded-lg hover:bg-gray-200 hover:text-black transition-colors duration-200 text-gray-800 justify-start text-sm"> {/* Adjusted colors to gray-800 and hover to black */}
                <EventAvailableIcon /> {/* Using inline SVG */}
                Change Banner
              </button>
            </Link>
          </li>

          {/* Post Blogs Link */}
          <li>
            <Link to="/EmailTable" onClick={toggleSidebar} className="block w-full"> {/* Added block w-full */}
              <button className="flex items-center w-full py-2 px-4 rounded-lg hover:bg-gray-200 hover:text-black transition-colors duration-200 text-gray-800 justify-start text-sm"> {/* Adjusted colors to gray-800 and hover to black */}
                <PencilIcon /> {/* Using inline SVG */}
                News Letter
              </button>
            </Link>
          </li>

          {/* Members Link */}
          <li>
            <Link to="/UserTable" onClick={toggleSidebar} className="block w-full"> {/* Added block w-full */}
              <button className="flex items-center w-full py-2 px-4 rounded-lg hover:bg-gray-200 hover:text-black transition-colors duration-200 text-gray-800 justify-start text-sm"> {/* Adjusted colors to gray-800 and hover to black */}
                <PeopleIcon /> {/* Using inline SVG */}
                Members
              </button>
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex min-h-screen font-poppins bg-gray-200"> {/* Main flex container, now row-based */}
      {/* Tailwind CSS CDN - for styling */}
      <script src="https://cdn.tailwindcss.com"></script>
      {/* Google Fonts - Poppins for professional typography */}
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* Sidebar component - will be fixed on mobile, static on desktop */}
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main content wrapper: contains Navbar and Main content area */}
      <div className="flex flex-col flex-1"> {/* This div takes remaining width */}
        {/* Responsive Navbar */}
        <nav className="bg-transparent backdrop-filter backdrop-blur-md p-4 flex justify-between items-center shadow-md z-30">
          {/* Hamburger button for small screens (still needed here) */}
          <button
            onClick={toggleSidebar}
            className="text-gray-800 focus:outline-none hover:text-gray-600 mr-4 lg:hidden"
            aria-label="Toggle sidebar"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              ></path>
            </svg>
          </button>
          {/* Logo and Dashboard Title */}
          <div className="flex items-center">
            {/* Image Logo */}
            <img
              src={Logo} // Assuming Logo is correctly imported and available
              alt="Company Logo"
              className="h-10 w-22 rounded-full mr-3" // Adjusted width to 22 (88px) for better logo display
              onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/40x40/CCCCCC/000000?text=Logo"; }} // Fallback
            />
            <h1 className="text-sm font-semibold text-emerald-700">Admin Dashboard</h1>
          </div>
          {/* Removed Profile and Logout options */}
        </nav>

        {/* Main content area */}
        <main className="flex-1 p-8 overflow-auto bg-gray-100 text-gray-800">
          <Routes>
            {/* The default route and /Index now render the main dashboard content */}
            <Route path="/" exact={true} element={<DashIndex />} />
            <Route path="/DashIndex" exact={true} element={<DashIndex />} />
            <Route path="/AddFruitForm" exact={true} element={<AddFruitForm />} />
            <Route path="/OrderDetailsTable" exact={true} element={<OrderDetailsTable />} />
            <Route path="/BannerUpload" exact={true} element={<BannerUpload />} />
            <Route path="/EmailTable" exact={true} element={<EmailTable />} />
            <Route path="/UserTable" exact={true} element={<UserTable />} />
            {/* <Route path="/RegIndex" exact={true} element={<RegIndex />} /> */}
            {/* <Route path="/formfull/:trustId" element={<FormFull />} /> */}
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
