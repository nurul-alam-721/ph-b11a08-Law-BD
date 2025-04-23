import React from 'react';
import { toast } from 'react-toastify';

const Bookings = () => {
   const notify = () => toast.error(`Appointment Cancelled!`);
    return (
       <div>
       <div className='text-center py-8 space-y-2'>
       <h3 className='text-3xl text-black font-bold'>My Today Appointements</h3>
       <small className='text-gray-600'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.</small>
       </div>
         <button onClick={notify} className='text-red-500 font-semibold border w-full rounded-full py-1 border-red-400'>Cancel Appointment</button>
       </div>
            
                  
       
    );
};

export default Bookings;