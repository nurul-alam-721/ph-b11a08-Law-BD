import React from 'react';
import { NavLink } from 'react-router';
import logo from './../../assets/logo.png'

const Navbar = () => {
    const navLinks = <ul className='md:flex md:text-black text-md'>
        <li><NavLink className={({ isActive }) => (isActive && 'text-blue-600')} to={'/'}>Home</NavLink></li>
        <li><NavLink className={({ isActive }) => (isActive && 'text-blue-600')} to={'/bookings'}>My-Bookings</NavLink></li>
        <li><NavLink className={({ isActive }) => (isActive && 'text-blue-600')} to={'/blogs'}>Blogs</NavLink></li>
        <li><NavLink className={({ isActive }) => (isActive && 'text-blue-600')} to={'/contacts'}>Contact US</NavLink></li>
    </ul>
    return (
        <div className="navbar shadow-sm plus-jakarta-font">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
             {navLinks}
            </ul>
          </div>
          <div className='flex items-center gap-1'>
            <img src={logo} alt="" className='w-8 h-8'/>
            <div className='text-2xl font-bold text-black'><NavLink to={'/'}>Law.BD</NavLink></div>
          </div>
        
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 flex">
           {navLinks}
          </ul>
        </div>
        <div className="navbar-end">
          <a className="btn bg-green-600 rounded-full border-0">Contact Now</a>
        </div>
      </div>
    );
};

export default Navbar;