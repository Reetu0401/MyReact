import React from 'react'
import { motion } from 'framer-motion'

function Marquee() {
  return (
    <div className='w-full py-20 rounded-tl-3xl rounded-tr-3xl bg-[#004D43]'>
        <div className='text border-b border-t border-zinc-300 flex whitespace-nowrap'>
          <motion.h1 initial={{x:"0"}} animate={{x:"-100%"}} transition={{repeat:Infinity, ease:"linear", duration:10}}
          className='text-[25vw] tracking-tight leading-none font-stretch-50% font-bold pr-10'>
            WE ARE OCHI
          </motion.h1>
          <motion.h1 initial={{x:"0"}} animate={{x:"-100%"}} transition={{repeat:Infinity, ease:"linear", duration:10}}
          className='text-[25vw] tracking-tight leading-none font-stretch-50% font-bold pr-10'>
            WE ARE OCHI
          </motion.h1>
        </div>
    </div>
  )
}

export default Marquee