import React from 'react';
import bannerMain from '../../assets/banner-main.png';
import './banner.css'
const Banner = () => {
    return (
        <div className="container mx-auto rounded-3xl bg-[#131313] p-8  my-16 border space-y-5 text-center flex flex-col items-center bg-img">
            <img src={bannerMain} alt="" />
            <h1 className='text-white text-10 font-bold'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <h2 className='text-white text-2xl font-medium'>Beyond Boundaries Beyond Limits</h2>
            <div className="border-2 border-[#E7FE29] rounded-3xl p-2  w-cover flex justify-center">
                <button className='btn bg-[#E7FE29] rounded-2xl'>Claim Free Credit</button>
            </div>
        </div>
    );
};

export default Banner;