import React from "react";
import { NavLink } from "react-router";
import logo from './../../assets/logo.png'
import { FaFacebook, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer footer-center py-8 sm:footer-horizontal bg-neutral text-neutral-content">
      <div className="flex items-center gap-1 text-white">
        <img src={logo} alt="" className="w-8 h-8 text-white" />
        <div className="text-2xl font-bold">
          <NavLink to={"/"}>Law.BD</NavLink>
        </div>
      </div>
     const navLinks = (
         <ul className='md:flex text-white gap-10'>
           <li>
             <NavLink className={`isActive && 'text-blue-600' to="/"`}>Home</NavLink>
           </li>
           <li>
             <NavLink className={`isActive && 'text-blue-600' to="/bookings"`}>My-Bookings</NavLink>
           </li>
           <li>
             <NavLink className={`isActive && 'text-blue-600' to="/blogs"`}>Blogs</NavLink>
           </li>
           <li>
             <NavLink className={`isActive && 'text-blue-600' to="/contacts"`}>Contact US</NavLink>
           </li>
         </ul>
       );
      <nav className="border-t border-gray-400 border-dashed w-full py-4">
        <div className="grid grid-flow-col gap-4 items-center">
          <a href=""><FaFacebook size={25} className="text-white"/></a>
          <a href=""><FaLinkedin size={25} className="text-white"/></a>
          <a href=""><FaXTwitter size={25} className="text-white"/></a>
          <a href=""><FaYoutube size={30} className="text-white"/></a>
           
        </div>
      </nav>
    </footer>
  );
};

export default Footer;
