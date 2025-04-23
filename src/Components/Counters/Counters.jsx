import React from 'react';
import CountUp from 'react-countup';
import lawyerImg from '../../assets/lawyer.png'
import successReviewImg from '../../assets/success-review.png'
import successPatientsImg from '../../assets/success-patients.png'
import stuffsImg from '../../assets/success-staffs.png'

const Counters = () => {
    return (
        <div className='p-6'>
           <div className='text-center'>
           <h3 className='text-black text-3xl font-bold'>We Provide Best Law Services</h3>
           <small className='text-gray-500'>Our platform connects you with varified experienced lawyers across various specialities - all at your convenience</small>
           </div>
            <div className='grid md:grid-cols-2 mx-10 lg:grid-cols-4 gap-8 my-6'>
            <div className='text-black bg-gray-100 space-y-2 p-6 rounded-2xl'>
                <img src={lawyerImg} className='w-12 h-12' alt="" />
                <span className=' text-3xl font-bold space-y-2'><CountUp enableScrollSpy  end={199} duration={2}/>+</span>
                <h3 className='text-gray-400 font-bold text-xl'>Total Lawyers</h3>
            </div>
            <div className='text-black bg-gray-100 space-y-2 p-6 rounded-2xl'>
                <img src={successReviewImg} className='w-12 h-12' alt="" />
                <span className=' text-3xl font-bold space-y-1'><CountUp enableScrollSpy end={467} duration={3}/>+</span>
                <h3 className='text-gray-400 font-bold text-xl'>Total Reviews</h3>
            </div>
            <div className='text-black bg-gray-100 space-y-2 p-6 rounded-2xl'>
                <img src={successPatientsImg} className='w-12 h-12' alt="" />
                <span className=' text-3xl font-bold space-y-1'><CountUp enableScrollSpy end={1900} duration={4}/>+</span>
                <h3 className='text-gray-400 font-bold text-xl'>Total Cases Initiated</h3>
            </div>
            <div className='text-black bg-gray-100 space-y-2 p-6 rounded-2xl'>
                <img src={stuffsImg} className='w-12 h-12' alt="" />
                <span className=' text-3xl font-bold space-y-1'><CountUp enableScrollSpy end={300} duration={2}/>+</span>
                <h3 className='text-gray-400 font-bold text-xl'>Total Stuffs</h3>
            </div>
        </div>
        </div>
    );
};

export default Counters;