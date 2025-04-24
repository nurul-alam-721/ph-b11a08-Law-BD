import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import RechartsBar from '../RechartsBar/RechartsBar';
import { Link } from 'react-router';

const Bookings = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('appointments')) || [];
    setAppointments(stored);
  }, []);

  const handleCancel = (id) => {
    const filtered = appointments.filter(appt => appt.id !== id);
    localStorage.setItem('appointments', JSON.stringify(filtered));
    setAppointments(filtered);
    toast.error('Appointment Cancelled!');
  };

  return (
    <div>

    <div>
    {
    appointments.length > 0 && (
        <RechartsBar appointments={appointments} />
      ) 
   }

    </div>
      <div className="max-w-5xl mx-auto p-4 text-black">
    
      {appointments.length === 0 ? (
       <div className='text-center space-y-2'>
          <p className="text-center text-black text-3xl font-bold">You have not booked any appointment yet</p>
          <small className='text-gray-500'>Our platform connects you with verified experienced Lawyers across various specialities - all at your convenience</small> <br />
         <Link to={'/'}> <button className='btn bg-green-600 rounded-full border-0 text-white mt-4'>Book an Appointment</button></Link>
       </div>
      ) : (
        appointments.map((appt, index) => (
          <div key={index} className="border border-gray-200 p-4 rounded-xl shadow my-4">
          <div className='flex justify-between'>
          <div>
           <h4 className="text-xl font-bold">{appt.name}</h4>
           <p className='text-gray-600'>{appt.speciality}</p>
           </div>
            <p className='text-gray-600'>Appointment Fee: {appt.consultationFee}</p>
          </div>
            <button
              onClick={() => handleCancel(appt.id)}
              className="mt-4 text-red-600 font-semibold border w-full rounded-full py-1 border-red-600 hover:bg-red-50"
            >
              Cancel Appointment
            </button>
          </div>
        ))
      )}
    </div>
    </div>
  );
};

export default Bookings;
