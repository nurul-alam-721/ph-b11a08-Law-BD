import React from 'react';
import erroBg from '../assets/error.jpg'
import { Link} from 'react-router';
import Navbar from '../Components/Navbar/Navbar';

const Error = () => {
    return (
       <div className='bg-white'>
        <Navbar></Navbar>
         <div className="flex justify-center items-center min-h-screen">
        <div className="relative w-full max-w-4xl h-[70vh] flex justify-center">
          <img
            src={erroBg}
            className="w-full h-full object-contain"
          />
          <div className="absolute ml-56 mt-76 md:mt-84 md:ml-70 lg:ml-72 lg:mt-84">
          <button className="btn btn-primary  md:text-sm px-4 rounded-full md:px-4">
            <Link to={'/'}>Go to Home</Link>
            </button>
          </div>
        </div>
      </div>
       </div>
    );
};

export default Error;