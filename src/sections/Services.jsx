import React, { useEffect } from 'react'
import service1 from "../assets/service1.webp"
import service2 from "../assets/service2.webp"
import service3 from "../assets/service3.webp"
import service4 from "../assets/service4.webp"
import service5 from "../assets/service5.webp"
import service6 from "../assets/service6.webp"
import Aos from 'aos'
import 'aos/dist/aos.css'
import { FaPlay } from 'react-icons/fa'

const Services = () => {
  useEffect(()=>{
        Aos.init({
          duration:800,
          delay:200,
          once:false,
        })
      },[])
  return (
    <div id='services' className='w-full bg-gray-200 lg:px-22 px-5 lg:py-22 py-20 flex flex-col justify-between lg:items-center items-left gap-5'>
      <h1 data-aos="zoom-in" data-aos-delay="100" className='lg:text-5xl text-3xl font-fakhwang font-semibold'>Discover your next dream trip</h1>
      <p data-aos="zoom-in" data-aos-delay="200" className='text-gray-500 lg:w-[60%] w-full lg:text-center text-left' >Here you will find the next dream travel You want</p>
      <hr data-aos="zoom-in" data-aos-delay="300" className='lg:w-[7%] w-[20%] border-2 border-orange-600' />
      {/* Services grid Here */}
      {/* first row */}
     {/* Services Grid */}
<div
  data-aos="zoom-in"
  data-aos-delay="400"
  className="w-full grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 mt-10"
>
  {[service1, service2, service3].map((img, index) => (
    <div
      key={index}
      style={{ backgroundImage: `url(${img})` }}
      className="relative bg-cover bg-center h-[320px] rounded-xl overflow-hidden flex items-end p-6"
    >
      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 w-full flex justify-between items-end">
        <div>
          <h1 className="text-white text-xl font-semibold">
            Padar Island
          </h1>
          <p className="text-gray-200 text-sm">Indonesia</p>
        </div>

        <button className="bg-white w-12 h-12 rounded-full flex justify-center items-center">
          <FaPlay className="text-black" />
        </button>
      </div>
    </div>
  ))}
</div>
<div
  data-aos="zoom-in"
  data-aos-delay="400"
  className="w-full grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-6 mt-10"
>
  {[service4, service5, service6].map((img, index) => (
    <div
      key={index}
      style={{ backgroundImage: `url(${img})` }}
      className="relative bg-cover bg-center h-[320px] rounded-xl overflow-hidden flex items-end p-6"
    >
      {/* Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 w-full flex justify-between items-end">
        <div>
          <h1 className="text-white text-xl font-semibold">
            Padar Island
          </h1>
          <p className="text-gray-200 text-sm">Indonesia</p>
        </div>

        <button className="bg-white w-12 h-12 rounded-full flex justify-center items-center">
          <FaPlay className="text-black" />
        </button>
      </div>
    </div>
  ))}
</div>
    </div>
  )
}

export default Services