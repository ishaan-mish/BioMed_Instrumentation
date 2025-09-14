import React from 'react';
import chinguImage from '../assets/Chingu.jpg'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBottleWater, faHeart } from '@fortawesome/free-solid-svg-icons';

const Home = () => {
  return (
    <div className="flex flex-col items-start justify-start h-screen bg-white "> {/* Align items to the start */}
      {/* Header Section */}
      <div className="flex items-center p-4">
        {/* Heart Icon */}
        <FontAwesomeIcon icon={faBottleWater} style={{ color: '#8fc0e0' }} className="text-3xl" />
        <h1 className="text-black text-3xl ml-2">BioMedical Instrumentation 2</h1>
      </div>

      {/* Banner Section */}
      <div className="flex w-full max-w-6xl p-8 bg-white rounded-lg mt-4">
        {/* Left Column */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <h1 className="text-9xl font-bold" style={{ fontFamily: 'Gloria Hallelujah, cursive' }}>
          <span style={{ color: '#734432' }}>Chi</span>
          <span style={{ color: '#e08364' }}>ngu</span>
            </h1>
          
          {/* Wrapping the paragraphs in a container for proper stacking */}
          <div className="text-center">
          <p className="text-5xl mt-4" style={{ color: '#734432', fontFamily: 'Italianno, cursive' }}>Your Lifeline to Health</p>
          <p className="text-xl" style={{ color: '#734432' }}>and Safety, Anytime, Anywhere</p>
          {/* Login and Signup Buttons */}
            <div className="mt-8">
              <a 
                href="/login" 
                className="bg-[#8fc0e0] text-white py-2 px-4 rounded hover:bg-opacity-80 transition duration-300 mx-2"
              >
                Login
              </a>
              <a 
                href="/signup" 
                className="bg-[#8fc0e0] text-white py-2 px-4 rounded hover:bg-opacity-80 transition duration-300 mx-2"
              >
                Signup
              </a>
            </div>
          </div>
        </div>
        
        {/* Right Column */}
        <div className="flex-1 flex items-center justify-center">
          <img 
            src={chinguImage} 
            alt="Chingu" 
            className="transition-transform duration-300 transform hover:scale-105" // Add scaling effect
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
