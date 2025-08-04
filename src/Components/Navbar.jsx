import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.scss'; // Optional if you have custom styles

const Navbar = () => {
  const [menuBorder, setMenuBorder] = useState('parents');

  return (
    <div className="Navbar bg-white text-black p-4 flex justify-center items-center w-full overflow-auto">
      <nav className="ml-8">
        <ul className="flex items-center space-x-6 w-full overflow-auto">
          <li
            className={`cursor-pointer px-3 py-2 ${
              menuBorder === 'parents'
                ? 'border-b-4 border-violet-500 bg-violet-50 text-purple-600 font-semibold'
                : 'text-gray-600 hover:text-black'
            }`}
            onClick={() => setMenuBorder('parents')}
          >
            <Link to="/">Parents</Link>
          </li>

          <li
            className={`cursor-pointer px-3 py-2 ${
              menuBorder === 'kids'
                ? 'border-b-4 border-violet-500 bg-violet-50 text-purple-600 font-semibold'
                : 'text-gray-600 hover:text-black'
            }`}
            onClick={() => setMenuBorder('kids')}
          >
            <Link to="/Kids">Kids</Link>
          </li>

          <li
            className={`cursor-pointer px-3 py-2 ${
              menuBorder === 'students'
                ? 'border-b-4 border-violet-500 bg-violet-50 text-purple-600 font-semibold'
                : 'text-gray-600 hover:text-black'
            }`}
            onClick={() => setMenuBorder('students')}
          >
            <Link to="/Students">Students</Link>
          </li>

          <li
            className={`cursor-pointer px-3 py-2 ${
              menuBorder === 'professionals'
                ? 'border-b-4 border-violet-500 bg-violet-50 text-purple-600 font-semibold'
                : 'text-gray-600 hover:text-black'
            }`}
            onClick={() => setMenuBorder('professionals')}
          >
            <Link to="/Professionals">Professionals</Link>
          </li>

          <li
            className={`cursor-pointer px-3 py-2 ${
              menuBorder === 'tutors'
                ? 'border-b-4 border-violet-500 bg-violet-50 text-purple-600 font-semibold'
                : 'text-gray-600 hover:text-black'
            }`}
            onClick={() => setMenuBorder('tutors')}
          >
            <Link to="/Tutors">Tutors</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
