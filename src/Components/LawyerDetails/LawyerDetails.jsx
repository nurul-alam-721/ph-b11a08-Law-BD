import React from 'react';

const LawyerDetails = () => {
    const data = useLoaderData();
   console.log(data)
    return (
        <div>
            <div className='text-center max-w-2xl mx-auto mt-8'>
                <h3 className='text-black font-bold text-2xl'>Lawyer’s Profile Details</h3>
                <small className='text-gray-600'>Skilled lawyer with expertise in civil, criminal, and corporate law. Committed to providing reliable legal advice, strong representation, and tailored solutions to meet every client’s unique needs.</small>
            </div>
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
                    <button className='btn w-full btn-outline mt-2 rounded-full text-blue-600'><Link to={'/details'}>View Details</Link></button>
                </div>
              </div>
        </div>
    );
};

export default LawyerDetails;