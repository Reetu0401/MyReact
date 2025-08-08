import { motion, useAnimation } from "framer-motion";
import React from "react";

function Feature() {
  const cards = [useAnimation(), useAnimation(),useAnimation(), useAnimation()]

  const handleHover = (index)=>{
    cards[index].start({y: "0" });
  };
  const handleHoverEnd = (index)=>{
    cards[index].start({y: "100%" });
  };
  return (
    <div data-scroll data-scroll-section className="relative w-full py-10">
      <div className="w-full px-15 border-b border-zinc-700 pb-14">
        <h1 className='text-6xl font-["Neue_Montreal"]'>Featured projects</h1>
      </div>
      <div className="px-16">
      {/* First row */}
        <div className="cards w-full flex gap-10 mt-10">
          <motion.div 
          onHoverStart={()=>handleHover(0)} 
          onHoverEnd={()=>handleHoverEnd(0)} 
          className="cardcontainer relative w-1/2 h-[70vh]">
            <div className="card w-full h-full rounded-xl overflow-hidden">
            <h1 className="absolute overflow-hidden left-full -translate-x-1/2 -translate-y-1/2 top-1/2 z-[9] text-[#CDEA68] font-bold text-8xl w-[80vh] leading-none tracking-tighter font-['Neue_Montreal']">
              {"SALIENCE LABS".split("").map((item, index) => (
                <motion.span 
                initial={{y:"100%"}} 
                animate={cards[0]} 
                transition={{ease: [0.22, 1, 0.36, 1], delay: index*.05}}
                className="inline-block">
                  {item}
                </motion.span>
              ))}
            </h1>
              <img
                className="w-full h-full bg-cover"
                src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-1326x1101.png"
                alt=""
              />
            </div>
          </motion.div>
          <motion.div 
          onHoverStart={()=>handleHover(1)} 
          onHoverEnd={()=>handleHoverEnd(1)} 
          className="cardcontainer relative w-1/2 h-[70vh]">
            <div className="card w-full h-full rounded-xl overflow-hidden">
             <h1 className="absolute overflow-hidden right-full translate-x-1/2 -translate-y-1/2 top-1/2 z-[9] w-[75vw] text-[#CDEA68] font-bold text-8xl leading-none tracking-tighter font-['Neue_Montreal']">
              {"CARDBOARD SPACESHIP".split("").map((item, index) => (
                <motion.span 
                initial={{y:"100%"}} 
                animate={cards[1]} 
                transition={{ease: [0.22, 1, 0.36, 1], delay: index*.05}}
                className="inline-block">
                  {item}
                </motion.span>
              ))}
            </h1>
              <img
                className="w-full h-full bg-cover"
                src="img0.png"
                alt=""
              />
            </div>
          </motion.div>
          </div>
      </div>
      
      <tr></tr>



      <div className="flex justify-center mt-10">
        <button className="px-5 py-3 rounded-full flex items-center gap-7 border bg-zinc-100 text-black tracking-tighter">
          VIEW ALL CASE STUDIES
          <div className="w-2 h-2 bg-black rounded-full"></div>
        </button>
      </div>
    </div>
  );
}

export default Feature;
