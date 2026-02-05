import React, { useEffect, useRef, useState } from 'react'
import { RiSearchLine } from "react-icons/ri";
import { WiDaySunny } from "react-icons/wi";
import { BsCloudLightningRainFill } from "react-icons/bs";
import { CiCloudMoon } from "react-icons/ci";
import { CiCloudSun } from "react-icons/ci";
import { BsFillCloudsFill } from "react-icons/bs";
import { LiaCloudSunRainSolid } from "react-icons/lia";
import { BsFillCloudRainFill } from "react-icons/bs";
import { PiSnowflakeBold } from "react-icons/pi";
import { PiWindLight } from "react-icons/pi";
import { WiHumidity } from "react-icons/wi";
import { BsCloudSun } from "react-icons/bs";
import { WiMoonAltNew } from "react-icons/wi";
// import { GiFog } from "react-icons/gi";
import { BsCloudFog2Fill } from "react-icons/bs";



const Weather = () => {

  const [weatherData, setWeatherData]= useState(false);
 
  const allIcons ={
    "01d": WiDaySunny,
    "01n": WiMoonAltNew,
    "02d": BsCloudSun,
    "02n": BsCloudSun,
    "03d": CiCloudSun,
    "03n": CiCloudMoon,
    "04d": BsFillCloudsFill,
    "04n": BsFillCloudsFill,
    "09d": BsFillCloudRainFill,
    "09n": BsFillCloudRainFill,
    "10d": LiaCloudSunRainSolid,
    "10n": LiaCloudSunRainSolid,
    "13d": PiSnowflakeBold,
    "13n": PiSnowflakeBold,
    "50d": BsCloudFog2Fill,
    "50n": BsCloudFog2Fill,
  } 

  // MAKING A FUNCTION THAT WILL CALL THE API
  const search = async (city)=>{
    if(city === ""){
      alert("Enter City Name");
    }
    try {
      const url= `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;

      const response = await fetch(url);
      const data = await response.json();
      
      if(!response.ok){
        alert(data.message);
        return;
      }

      console.log(data);
      const icon = allIcons[data.weather[0].icon] || WiDaySunny;
      setWeatherData({
        humidity: data.main.humidity, 
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon
      })
    } catch (error) {
      setWeatherData(false);
      console.error("Error in fetching wether data")
    }
  } 
  useEffect(()=>{
    search("Delhi"); 
  },[])
  
  const inputRef = useRef()
  return (
    <div className='weather w-80 h-9/12 flex flex-col items-center justify-center rounded-[10px] p-10 bg-linear-to-r from-fuchsia-600 to-pink-600 place-self-center'>
      <div className="search-bar flex items-center mb-3 gap-2 relative">
        <input 
        ref={inputRef}
        type="text" placeholder='Search' 
        onClick={()=>search(inputRef.current.value)}
        className=' h-9 pl-4 pr-8 text-lg text-neutral-700 rounded-4xl border-none outline-none bg-neutral-100'/>
        <div className='absolute right-2 text-neutral-700 text-xl cursor-pointer'>
            <RiSearchLine/>
        </div>
      </div>
      {weatherData?<>
      <div className='mt-8 flex flex-col items-center font-libre text-amber-100'>
        {weatherData && (
          <>
            <div className='text-neutral-800 text-8xl'>
              <weatherData.icon/>
            </div>
          </>
        )}
        <h1 className='mt-4 text-5xl'>{weatherData.temperature}°c</h1>
        <p className='text-2xl '>{weatherData.location}</p>
      </div>
      <div className='w-full mt-10 flex justify-between text-amber-100'>
        <div className='flex items-center gap-1'>
          <div className=' text-3xl'><WiHumidity/></div>
          <div className='text-sm'>
            <p>{weatherData.humidity}</p>
            <span>Humidity</span>
          </div>
        </div>
        <div className='flex items-center gap-1'>
          <div className='text-3xl'><PiWindLight/></div>
          <div className='text-sm'>
            <p>{weatherData.windSpeed} km/h</p>
            <span>wind speed</span>
          </div>
        </div>
      </div>
      </>:<></>}
      
    </div>
  )
}

export default Weather
