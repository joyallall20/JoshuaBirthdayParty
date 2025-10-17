import React from "react";
import { MapPin, Clock, Utensils, Cake } from "lucide-react";
import { motion } from "framer-motion";
import { Pin } from 'lucide-react';

const Venue = () => {
  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      <div
        className="relative z-10 lg:w-[1200px] lg:h-[500px] w-[90%]
        border-4 border-teal-600 bg-white/60 backdrop-blur-xl
        rounded-2xl shadow-2xl flex flex-col md:flex-row items-center justify-between p-8 md:p-12"
      >
        {/* Left Section */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 flex flex-col justify-center text-center md:text-left space-y-4 md:pr-8"
        >
          <h2 className="text-4xl font-extrabold text-teal-700 mb-4">Venue</h2>
          <div className="flex items-center justify-center md:justify-start lg:gap-3 gap-1 text-lg text-gray-700">
            <MapPin className="text-teal-700  w-6 h-6" />
            <p>LIGHTHOUSE Church - Ghitorni</p>
          </div>
          <p className="text-gray-700 text-lg leading-relaxed">
            Fretless, Plot no. 4, Khasra no. 855, 854, 856/2, G/F, Club drive road, 
            Chaudhary Jeewan Lal Street, Opposite To Farm 45, Ghitorni, New Delhi - 110030
          </p>
         <div className="relative top-[-11px]">
           <a
            href="https://www.google.com/maps/place/Lighthouse/@28.4912511,77.1458311,336m/data=!3m2!1e3!4b1!4m6!3m5!1s0x390d1fd75f4ef05d:0xebfa66e78795d1ce!8m2!3d28.4912487!4d77.1471186!16s%2Fg%2F11sy40cckb?entry=ttu&g_ep=EgoyMDI1MTAxMy4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center md:justify-start gap-2 text-teal-600  cursor-pointer hover:text-green-600"
          >
             <Pin /> View on Google Maps
          </a>
         </div>
        </motion.div>

        {/* Divider */}
        <div className="hidden md:block  w-[2px] h-60 bg-teal-600/40 mx-8"></div>
       

        {/* Right Section */}
      <div className="relative lg:mt-0 mt-3">
          <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 flex flex-col justify-center text-center md:text-left space-y-4 md:pl-8"
        >
          <h2 className="text-4xl font-extrabold text-teal-700 mb-4">Schedule</h2>
          <div className="flex items-center justify-center md:justify-start gap-3 text-lg text-gray-700">
            <Clock className="text-teal-700 w-6 h-6" />
            <p><b>Worship:</b> 4:30 PM</p>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3 text-lg text-gray-700">
            <Cake className="text-teal-700 w-6 h-6" />
            <p><b>Cake Cutting:</b> 6:00 PM</p>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-3 text-lg text-gray-700">
            <Utensils className="text-teal-700 w-6 h-6" />
            <p><b>Dinner:</b> 7:30 PM</p>
          </div>
        </motion.div>
      </div>
      </div>
    </div>
  );
};

export default Venue;
