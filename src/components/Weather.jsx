import React from 'react'
import { RiSearchLine } from "react-icons/ri";
import { WiDaySunny } from "react-icons/wi";
import { BsCloudLightningRainFill } from "react-icons/bs";
import { PiWindLight } from "react-icons/pi";
import { WiHumidity } from "react-icons/wi";


const Weather = () => {
  return (
    <div className='weather w-80 h-9/12 flex flex-col items-center justify-center rounded-[10px] p-10 bg-linear-to-r from-fuchsia-600 to-pink-600 place-self-center'>
      <div className="search-bar flex items-center mb-3 gap-2 relative">
        <input 
        type="text" placeholder='Search' 
        className=' h-9 pl-4 pr-8 text-lg text-neutral-700 rounded-4xl border-none outline-none bg-neutral-100'/>
        <div className='absolute right-2 text-neutral-700 text-xl cursor-pointer'>
            <RiSearchLine/>
        </div>
      </div>
      <div className='mt-8 flex flex-col items-center font-libre text-amber-100'>
        {/* <div className='text-amber-300 text-8xl'><WiDaySunny/></div> */}
        <div className='text-neutral-800 text-8xl'><BsCloudLightningRainFill/></div>
        <h1 className='mt-4 text-5xl'>16</h1>
        <p className='text-2xl '>Location</p>
      </div>
      <div className='w-full mt-10 flex justify-between text-amber-100'>
        <div className='flex items-center gap-1'>
          <div className=' text-3xl'><WiHumidity/></div>
          <div className='text-sm'>
            <p>91%</p>
            <span>Humidity</span>
          </div>
        </div>
        <div className='flex items-center gap-1'>
          <div className='text-3xl'><PiWindLight/></div>
          <div className='text-sm'>
            <p>3.6k/hr</p>
            <span>wind speed</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Weather
