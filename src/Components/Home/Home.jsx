import React from 'react';
import Banner from '../Banner/Banner';
import { useLoaderData } from 'react-router';
import Lawyer from '../Laywer/Lawyer';


const Home = () => {
    const data = useLoaderData();
    console.log(data)
    return (
        <div>
          <Banner></Banner>
          <div className='text-black text-center max-w-3xl mx-auto mt-6'>
            <h3 className='text-3xl font-bold'>Our Best Lawyers</h3>
            <small>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</small>
          </div>
          <div className='grid md:grid-cols-2 gap-6 py-6'>
          {
            data.map(lawyer=><Lawyer key={lawyer.id} lawyer={lawyer}></Lawyer>)
          }
          </div>
        </div>
    );
};

export default Home;