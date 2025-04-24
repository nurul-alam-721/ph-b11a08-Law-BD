import React from 'react';
import bannerImage from './../../assets/banner-img-1.png'


const Banner = () => {
    return (
<div
  className="hero h-[340px] md:h-[450px] rounded-2xl my-4"
  style={{
    backgroundImage: `url(${bannerImage})`
  }}
>

  <div className="hero-content text-neutral-content text-center bg-blend-overlay plus-jakarta-font">
    <div className="max-w-3xl">
      <h1 className="mb-5 text-2xl md:text-3xl lg:text-4xl font-bold">It avoids subjective claims or exaggeration that might raise red flags legally</h1>
      <small className="mb-5">
      Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
      </small>
    </div>
  </div>
</div>
    );
};

export default Banner;