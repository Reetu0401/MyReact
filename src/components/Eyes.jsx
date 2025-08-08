import React, { useEffect, useState } from "react";

const Eyes = () => {
  const[rotate, setRotate] = useState(0);

  useEffect(()=>{
    window.addEventListener("mousemove", (e)=>{
      let mouseX = e.clientX;
      let mouseY = e.clientY;

      let deltaX = mouseX-window.innerWidth/2;
      let deltaY = mouseY-window.innerHeight/2;

      var angle = Math.atan2(deltaY, deltaX)*(180/Math.PI);
      setRotate(angle-180);

    })
  })
return (
    <div className="eyes w-full h-screen overflow-hidden">
      <div data-scroll data-scroll-speed="-.7" className='relative w-full h-full bg-cover bg-center bg-[url("back.jpg")]'>
        <div className="absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] flex gap-10">
          <div data-scroll data-scroll-section data-scroll-speed=".2" className="flex justify-center items-center w-[15vw] h-[15vw] rounded-full bg-zinc-100">
            <div className="relative bg-zinc-900 rounded-full h-2/3 w-2/3">
              <div style={{transform:`rotate(${rotate}deg)`}} className="absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] line w-full h-1/6">
                <div className="bg-zinc-100 rounded-full w-6 h-6"></div>
              </div>
            </div>
          </div>
          <div data-scroll data-scroll-section data-scroll-speed=".2" className="flex justify-center items-center w-[15vw] h-[15vw] rounded-full bg-zinc-100">
            <div className="relative bg-zinc-900 rounded-full h-2/3 w-2/3">
            <div style={{transform:`rotate(${rotate}deg)`}} className="absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] line w-full h-1/6">
              <div className="bg-zinc-100 rounded-full w-6 h-6"></div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Eyes;
