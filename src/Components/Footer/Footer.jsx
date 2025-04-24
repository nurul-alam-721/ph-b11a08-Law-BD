import React from "react";
import { NavLink } from "react-router";
import logo from './../../assets/logo-footer.png'
import { FaFacebook, FaLinkedin, FaXTwitter, FaYoutube } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer flex flex-col footer-center py-8 sm:footer-horizontal bg-neutral text-neutral-content">
      <div className="flex items-center gap-1 text-white">
        <img src={logo} alt="" className="w-8 h-8 text-white" />
        <div className="text-2xl font-bold">
          <NavLink to={"/"}>Law.BD</NavLink>
        </div>
      </div>
         <ul className='md:flex space-y-0 text-white text-lg gap-10'>
            <li><NavLink to="/" className={({ isActive }) => isActive && 'text-blue-600'}>Home</NavLink></li>
            <li><NavLink to="/bookings" className={({ isActive }) => isActive && 'text-blue-600'}>My-Bookings</NavLink></li>
            <li><NavLink to="/blogs" className={({ isActive }) => isActive && 'text-blue-600'}>Blogs</NavLink></li>
            <li><NavLink to="/contacts" className={({ isActive }) => isActive && 'text-blue-600'}>Contact US</NavLink></li>
          </ul>
          <div className="border-t border-gray-400 border-dashed w-full py-4">
  <div className="grid grid-flow-col gap-4 items-center">
    <a href="https://web.facebook.com/nurul.alam.480550">
      <FaFacebook size={25} className="text-blue-600" />
    </a>
    <a href="https://www.linkedin.com/in/nurul-alam-8988b1361/">
      <FaLinkedin size={25} className="text-blue-600" />
    </a>
    <a href="https://twitter.com/">
      <FaXTwitter size={25} className="text-white" />
    </a>
    <a href="https://www.youtube.com/">
      <FaYoutube size={30} className="text-red-600" />
    </a>
  </div>
</div>

    </footer>
  );
};

export default Footer;
