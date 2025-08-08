import React from 'react'

function Cards() {
  return (
    <div className='w-full h-screen bg-zinc-900 flex items-center gap-5 px-24'>
        <div className='cardcontainer h-[45vh] w-1/2'>
          <div className='card relative rounded-xl w-full h-full bg-[#0c453e] flex items-center justify-center'>
            <img src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg" alt="" />
            <button className='absolute left-10 bottom-10 px-4 py-1 border rounded-full text-[#CDEA68] text-[12px]'>&copy;2019-2022</button>
          </div>
        </div>
        <div className='cardcontainer flex gap-5 h-[45vh] w-1/2'>
          <div className='card relative w-1/2 rounded-xl h-full bg-[#062622] flex items-center justify-center'>
          <img src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
          <button className='absolute left-10 bottom-10 px-4 py-1 border rounded-full text-[#CDEA68] text-[12px] uppercase'>Rating 5.0 on clutch</button>
          </div>
          <div className='card relative w-1/2 rounded-xl h-full bg-[#062622] flex items-center justify-center'>
          <img className="h-32" src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="" />
          <button className='absolute left-10 bottom-10 px-4 py-1 border rounded-full text-[#CDEA68] text-[12px] uppercase'>business bootcamp alumni</button>
          </div>
        </div>

    </div>
  )
}

export default Cards