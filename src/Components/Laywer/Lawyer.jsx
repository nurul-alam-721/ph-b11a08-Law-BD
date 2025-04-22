import React from 'react';
import { BiRegistered } from 'react-icons/bi';
import {} from "react-icons/fa6";
import { Link } from 'react-router';


const Lawyer = ({lawyer}) => {
    const {image, name, speciality, licenseNumber, experience, id} = lawyer; 
    return (
<div className=" bg-white  max-w-lg text-black border border-blue-100 rounded-2xl shadow">
  <div className="flex p-4 gap-4 items-center">
    <img
      src={image}
      className="h-36 w-36 object-cover rounded-xl shadow-xl "
    />
    <div>
      <div className='flex gap-2'>
      <h3 className='text-green-600 text-sm font-semibold bg-blue-50 px-6 py-2 rounded-full'>Available</h3>
      <h3 className='text-blue-600 text-sm font-semibold bg-blue-50 px-6 py-2 rounded-full'>{experience}</h3>
      </div>
      <h4 className="text-lg font-bold">{name}</h4>
      <p>{speciality}</p>
      <div className='flex items-center gap-1'>
        <span><BiRegistered></BiRegistered></span>
        <small>License No: {licenseNumber}</small>
        </div>
        <button className='btn w-full btn-outline hover:bg-green-500 hover:text-white mt-2 rounded-full text-blue-600'><Link to={`/details/${id}`}>View Details</Link></button>
    </div>
  </div>
</div>
    );
};

export default Lawyer;