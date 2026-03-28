import React from 'react';
import dollerImg from "../../assets/Currency.png"
const Navbar = ({coin}) => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm container mx-auto">
                <div className="flex-1">
                    <img src="/src/assets/logo.png" alt="" />
                </div>
                <div className="flex-none">
                    <button className="btn flex justify-between items-center font-bold"> {coin} Coins
                        <img src={dollerImg} alt="" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Navbar;