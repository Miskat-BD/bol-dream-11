import React from 'react';
import './footer.css'
import footerLogo from '../assets/logo-footer.png'
const Footer = () => {
    return (
        <div className="relative">
            {/* Footer Up */}
            <div className='container mx-auto border border-white p-4 rounded-3xl absolute -top-40'>
                <div className="bg-img flex flex-col items-center space-y-4 py-28 px-56 rounded-3xl ">
                    <h1 className='text-3xl font-bold'>Subscribe to our Newsletter</h1>
                    <p>Get the latest updates and news right in your inbox!</p>
                    <div className="flex gap-4">
                        <input className='py-2 px-4' type="email" name="" id="" placeholder='Enter your email' />
                        <button className='btn btn-info border'>Subscribe</button>
                    </div>
                </div>
            </div>

            {/* Footer Down */}
            <div className="bg-[#06091A] pt-60 top-1">
                <div className="flex items-center flex-col pb-14">
                    <img src={footerLogo} alt="" />
                </div>
                {/* Footer Down-About */}
                <div className="grid grid-cols-3 border-2 border-red-600">
                    <div className="text-white space-y-4 w-2xs">
                        <h1>About Us</h1>
                        <p>We are a passionate team dedicated to providing the best services to our customers.</p>
                    </div>
                    <div className="text-white space-y-4 w-2xs">
                        <h1>Quick Links</h1>
                        <ul>
                            <li>Home</li>
                            <li>Services</li>
                            <li>About</li>
                            <li>Contact</li>
                        </ul>
                    </div>
                    <div className="text-white space-y-4 pb-16 w-96">
                        <h1>Subscribe</h1>
                        <p>Subscribe to our newsletter for the latest updates.</p>
                        <div className="flex ">
                        <input className='py-2 px-4' type="email" name="" id="" placeholder='Enter your email' />
                        <button className='btn btn-info border rounded-l-none rounded-r-2xl'>Subscribe</button>
                    </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;