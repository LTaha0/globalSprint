import React, { useEffect } from 'react'
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaPhoneAlt, FaTwitter } from 'react-icons/fa'
import { IoMail } from 'react-icons/io5'

const Footer = () => {

  return (
    <div id='contact' className='w-full bg-black lg:px-22 px-5 py-10 flex flex-col justify-center items-center gap-12'>
      <div id='top' className='bg-[#046e8f] w-full lg:p-10 p-6 rounded-md flex lg:flex-row flex-col justify-between items-start -mt-30 gap-6'>
        <div className='lg:w-[70%] w-full flex flex-col justify-between items-start gap-5 '>
          <h1 className='text-3xl font-fakhwang font-semibold text-white text-left lg:w-[60%] w-full'>Crafting unforgettable journeys , one adevnture at a time</h1>
          <hr className='lg:w-[10%] w-[20%] border-2 border-orange-600' />
        </div>
        <div className='lg:w-[30%] w-full flex flex-col justify-between items-start gap-5 '>
          <h1 className='text-xl  text-white '>Subscribe our Newsletter</h1>
          <div className='flex lg:flex-row flex-col gap-3 w-full'>
              <input type="email" placeholder='Enter your Email' className='bg-white p-3 rounded-md text-black' />
              <button className='bg-orange-600 text-white p-3 rounded-md '>Subscribe</button>
          </div>
        </div>
      </div>
      <div id='mid' className='text-white flex lg:flex-row flex-col justify-between items-start gap-10'>
        <div className='lg:w-[40%] w-full'>
          <h1 className='text-3xl font-fakhwang font-semibold '>Global Sprint</h1>
          <p className='mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum, incidunt!</p>
          <div className='flex flex-col justify-between items-start gap-2'>
            <div className='flex justify-start items-center gap-2'>
              <IoMail className='text-orange-600 text-xl'/><p>Hello@globalsprint.com</p>
            </div>
            <div className='flex justify-start items-center gap-2'>
              <FaPhoneAlt className='text-orange-600 text-xl'/><p>+020101020304</p>
            </div>
          </div>
        </div>
        <div className='lg:w-[20%] w-full'>
          <h1 className='text-xl font-fakhwang font-medium '>Quick Links</h1>
          <ul className='flex flex-col justify-between items-start gap-3 '>
            <li className='text-gray-300 hover:text-orange-600 cursor-pointer'>Home</li>
            <li className='text-gray-300 hover:text-orange-600 cursor-pointer'>About</li>
            <li className='text-gray-300 hover:text-orange-600 cursor-pointer'>Services</li>
            <li className='text-gray-300 hover:text-orange-600 cursor-pointer'>Features</li>
            <li className='text-gray-300 hover:text-orange-600 cursor-pointer'>Contact</li>
          
          </ul>
        </div>
        <div className='lg:w-[20%] w-full'>
          <h1 className='text-xl font-fakhwang font-medium '>Travel Services</h1>
          <ul className='flex flex-col justify-between items-start gap-3 '>
            <li className='text-gray-300 hover:text-orange-600 cursor-pointer'>Tour Packeges</li>
            <li className='text-gray-300 hover:text-orange-600 cursor-pointer'>Flight & Hotel deals</li>
            <li className='text-gray-300 hover:text-orange-600 cursor-pointer'>Travel Insuramce</li>
            <li className='text-gray-300 hover:text-orange-600 cursor-pointer'>Visa Assistance</li>
            <li className='text-gray-300 hover:text-orange-600 cursor-pointer'>Online booking</li>
          
          </ul>
        </div>
        <div className='lg:w-[20%] w-full'>
          <h1 className='text-xl font-fakhwang font-medium '>Follow Us</h1>
          <ul className='flex flex-col justify-between items-start gap-3 mt-5'>
            <li className='text-gray-300 hover:text-orange-600 cursor-pointer flex justify-between gap-2 items-center text-xl'><FaFacebook/>Facebook</li>
            <li className='text-gray-300 hover:text-orange-600 cursor-pointer flex justify-between gap-2 items-center text-xl'><FaInstagram/>Instagram</li>
            <li className='text-gray-300 hover:text-orange-600 cursor-pointer flex justify-between gap-2 items-center text-xl'><FaTwitter/>Twitter</li>
            <li className='text-gray-300 hover:text-orange-600 cursor-pointer flex justify-between gap-2 items-center text-xl'><FaLinkedin/>Linkedin</li>
          </ul>
        </div>

      </div>
      <hr className='w-full border-2 border-gray-800' />
      <div id='last' className='flex justify-between items-center gap-2 ' >
        <p className='text-gray-300 text-center'>Copyright 2026 , Globalsprint , All Rights reserved</p>
      </div>
    </div>
  )
}

export default Footer