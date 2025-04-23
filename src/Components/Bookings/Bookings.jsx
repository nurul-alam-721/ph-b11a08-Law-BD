import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import RechartsBar from '../RechartsBar/RechartsBar';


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
      {
         appointments.map(appointment=> <RechartsBar appointment={appointment}></RechartsBar> )
      }
      <div className="max-w-3xl mx-auto p-4 text-black">
      <div className="text-center py-8 space-y-2">
        <h3 className="text-3xl text-black font-bold">My Today Appointments</h3>
        <small className="text-gray-600">
          Our platform connects you with verified, experienced lawyers across various specialties — all at your convenience.
        </small>
      </div>

      {appointments.length === 0 ? (
        <p className="text-center text-black text-3xl font-bold">No appointments found.</p>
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
