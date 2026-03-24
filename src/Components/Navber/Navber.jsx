import React from 'react';
import navLogo from '../../assets/logo.png';
import dollarImg from '../../assets/dollar_1.png';

const Navber = () => {
  return (
    <div>
      <div className="navbar max-w-[1180px] mx-auto bg-white shadow-sm">
        
        <div className="flex-1">
          <img src={navLogo} alt="Logo" />
        </div>

        <div>
          <button className="flex items-center gap-2 rounded-full px-4">
            <span className="font-bold text-gray-800">60000000</span>
            <span className='text-gray-800'>Coins</span>
            <img src={dollarImg} alt="Dollar" className="w-6 h-6" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default Navber;