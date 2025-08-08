import { motion } from "framer-motion";
import React from "react";

const About = () => {
  return (
    <div className="w-full py-20 px-16 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl text-black z-20">
      <h1 className='font-["Neue_Montreal"] text-[3.5vw] leading-[3.5vw]'>
        Ochi is a strategic presentation agency for forward-thinking businesses
        that need to raise funds, sell products, explain complex ideas, and hire
        great people.
      </h1>

      <div className="w-full flex gap-5 border-t mt-16 border-[#a1b562] pt-9">
        <div className="w-full -mt-5 flex font-['Neue_Montreal'] text-zinc-800">
          <div className="w-1/2">
            <p>What you can expect:</p>
          </div>
          <div className="w-1/2 flex relative">
            <div className=" w-72 p-2">
              We partner with the companies and startups who make the world go
              round — they drive the net-zero economy, revolutionize crypto
              treasury management, build photonic chips, and open
              Michelin-starred restaurants.
              <br />
              <br /> We believe the mix of strategy and design (with a bit of
              coffee) is what makes your message clear, convincing, and
              captivating.
            </div>
            <div className="flex flex-col absolute top-40 right-28">
              S: <br />
              <br />
              <a href="#">Facebook</a>
              <a href="#">Instagram</a>
              <a href="#">Twitter</a>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full flex gap-5 border-t mt-28 border-[#a1b562] pt-3 -mb-7">
        <div className="w-1/2 -mt-1">
          <h1 className='text-5xl font-["Neue_Montreal"]'>Our approach:</h1>
          <button className="flex gap-8 items-center py-4 px-5.5 uppercase bg-zinc-800 rounded-full text-white mt-7 font-light text-[1vw]">
            Read More
            <div className="w-2 h-2 bg-zinc-100 rounded-full"></div>
          </button>
        </div>
        <div className="w-1/2 h-[60vh] mt-2 rounded-2xl overflow-hidden">
        <img className="h-full" src="img.jpg" alt="" />
        </div>
      </div>
    </div>
  );
};

export default About;

