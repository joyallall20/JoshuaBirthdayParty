import React, { useState, useEffect } from 'react';
import Banner from '../assets/decoration-removebg-preview.png';
import ballons from '../assets/ballonsR-removebg-preview.png';
import josh from '../assets/Josh.jpeg';
import pack from '../assets/pack3-removebg-preview.png';
import { Calendar, Church } from 'lucide-react';
import { motion } from "motion/react";
import NavButtons from "../Layout/NavButtons";

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const sections = [
    { id: "venue", label: "Venue" },
    { id: "rsvp", label: "RSVP" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className='lg:w-screen w-screen h-screen lg:h-screen relative overflow-hidden'>
      
      {/* Confetti background with scroll parallax */}
      <img 
        src={josh} 
        alt="" 
        className='lg:w-50 w-30 sm:w-24 sm:top-40 sm:left-7 top-45 left-30 rounded-4xl absolute lg:left-210 lg:top-50' 
      />

      {/* Main Heading */}
      <div className="absolute top-87 left-14 text-center lg:left-20 lg:top-50 z-20">
        <motion.h2
      className="text-2xl md:text-4xl font-extrabold text-gradient bg-gradient-to-r from-teal-400 via-yellow-400 to-pink-500
                 bg-clip-text text-transparent drop-shadow-lg tracking-wide uppercase select-none"
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      whileHover={{ scale: 1.05, y: -5, transition: { duration: 0.3 } }}
    >
      Join us to Celebrate
    </motion.h2>
        <motion.h2
          className="poppins-bold text-4xl sm:text-3xl lg:text-7xl mb-2 text-teal-600"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Joshua's
        </motion.h2>

        <motion.h1
          className="comic-relief-regular font-extrabold text-4xl sm:text-2xl lg:text-8xl text-yellow-500 drop-shadow-lg"
          initial={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          Birthday Party
        </motion.h1>

        <motion.div
          className="flex lg:mt-10 mt-5 poppins-bold items-center justify-center gap-2 text-lg sm:text-base lg:text-2xl text-teal-600 mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <Calendar className="w-6 h-6 text-teal-700" />
          <span>22 October - 4:00 PM</span>
        </motion.div>

    <motion.div
  className="flex lg:mt-[-7px] poppins-bold items-center justify-center gap-2 text-lg sm:text-base lg:text-2xl text-teal-600 "
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, delay: 2.2 }}
>
  <Church className='w-6 h-6 lg:left-0 lg:top-0 relative ] text-teal-700' />
  <span>LIGHTHOUSE Church - Ghitorny</span>
</motion.div>

      </div>

      {/* Decorations with floating animation */}
      <motion.img
        src={Banner}
        alt=""
        className='absolute lg:top-[-10px] -rotate-10 lg:w-160'
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.img
        src={Banner}
        alt=""
        className='absolute lg:top-[-10px] lg:left-180 rotate-10 lg:w-160'
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.3 }}
      />
      <motion.img
        src={ballons}
        className='absolute lg:left-130 w-50 top-40 left-[-40px] lg:top-10 lg:w-100  sm:block'
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
      <motion.img
        src={ballons}
        className='absolute w-50 left-50 top-40 block sm:hidden'
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
      <motion.img
        src={pack}
        alt=""
        className='hidden lg:block absolute lg:w-100 w-60 top-85 left-65 lg:left-240 lg:top-75'
      />

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-30">
        <NavButtons sections={sections} />
      </div>
    </div>
  );
};

export default Hero;
