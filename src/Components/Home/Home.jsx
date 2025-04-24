import React, { useEffect, useState } from 'react';
import Banner from '../Banner/Banner';
import { useLoaderData } from 'react-router-dom';
import Lawyer from '../Lawyer/Lawyer';
import Counters from '../Counters/Counters';

const Home = () => {
    const data = useLoaderData();
    const [displayLawyers, setDisplayLawyers] = useState([]);
    const [showAll, setShowAll] = useState(false);
    useEffect(()=>{
      if(showAll){
        setDisplayLawyers(data);
      }
      else{
        setDisplayLawyers(data.slice(0, 6));  
        window.scrollTo(0, 400);
      }
    }, [data, showAll])
    return (
        <div>
          <Banner></Banner>
          <div>
            <div className='text-black text-center max-w-3xl mx-auto mt-6'>
              <h3 className='text-3xl font-bold'>Our Best Lawyers</h3>
              <small>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</small>
            </div>
            <div className='grid md:grid-cols-2 gap-6 py-6'>
            {displayLawyers.map(lawyer => <Lawyer key={lawyer.id} lawyer={lawyer}></Lawyer>)}
            </div>
          <div className='flex justify-center'>  <button onClick={()=>setShowAll(prv=>!prv)} className='text-white btn bg-green-600 rounded-full px-4 py-2 font-bold text-xl border-0'>{!showAll? 'View All Lawyer' : 'Show Less'}</button></div>
          </div>
         <Counters></Counters>
        </div>
    );
};
export default Home;