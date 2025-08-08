import { motion } from 'framer-motion';
import React from 'react'
import { MdArrowOutward } from "react-icons/md";


function LandingPage() {
  return (
    <div className='w-full h-screen bg-zinc-900 text-white pt-1'>
        <div className="textstructure mt-52 px-20">  
          {/* leading none - no extra vertical space.
                tracking - horizontal space */}
          {["WE CREATE", "EYE OPENING", "PRESENTATIONS"].map((item, index)=>{
            return  <div className="masker">
            <div className='w-fit flex items-end overflow-hidden'>
              {index === 1 && (
                <motion.div 
                initial={{width: 0}} 
                animate={{width:"8vw"}} 
                transition={{ease:[0.65, 0, 0.35, 1], duration:1}}
                className='mr-[1vw] w-[8vw] h-[5.7vw] rounded-md relative -top-[1.2vw] overflow-hidden'>
                  <img src="card.jpg" className="h-full" alt="" />
                </motion.div>)}
            <h1 className='pt-[2vw] -mb-[1vw] text-[9vw] leading-[.75] font-["Founders_Grotesk_X-Condensed"] font-semibold'>{item}</h1>
            </div>
            </div>
          })}
        </div>
        <div className='border-t-1 border-zinc-700 mt-36 flex justify-between items-center py-3 px-16'>
          {["For public and private companies", "From the first pitch to IPO"].map((item, index)=>(
            <p className='text-md font-light tracking-tight leading-none'>{item}</p>
          ))}
          <div className='start flex items-center gap-1'>
            <div className='px-5 py-1.5 border-[1px] border-zinc-700 rounded-full font-light text-md uppercase'>Start the Project</div>
            <div className=' w-9 h-9 flex justify-center items-center border-[1px] border-zinc-700 rounded-full'><MdArrowOutward/></div>
          </div>
        </div>
    </div>
  )
}

export default LandingPage