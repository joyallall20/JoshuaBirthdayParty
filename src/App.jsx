import React, { useEffect } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Hero from "./Layout/Hero";
import Venue from "./Layout/Venue";
import confeti from "./assets/confeti.avif";
import Rsvp from './Layout/Rsvp'
import Footer from "./Layout/Footer";





const App = ({sections}) => {
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, {
    stiffness: 100,     
    damping: 20,        
    mass: 0.5,          
  });

 
  const parallaxY = useTransform(smoothY, [0, 1000], [0, -150]); 
 

  return (
    <div className="relative w-full overflow-x-hidden">
     
      <motion.img
        src={confeti}
        alt="Confetti Background"
        className="fixed top-0 left-0 w-full h-full object-cover z-0 blur-sm"
        style={{ y: parallaxY }}
      />

  
      <div className="relative z-10">
        <Hero sections={sections} />
        
        <div id="venue" className="">
           <Venue  />
        </div>
       
       <div id="rsvp" className="">
         <Rsvp  />
        </div> 
        <Footer/>     
      </div>
      
    </div>
  );
};

export default App;
