import React from 'react'

import search from '../../assets/search.png'
import notification from '../../assets/notification.png'
import { useNavigate } from 'react-router-dom';


const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div className='flex fixed top-0 flex-row justify-between w-full h-16 items-center px-6 z-50'>
      <div className='flex items-center'>
        <img className='h-10' src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/1920px-Netflix_2015_logo.svg.png" alt="logo" />
        <ul className='flex gap-4 ml-10'>
          <li onClick={() => navigate('/')} className='text-white cursor-pointer'>Home</li>
          <li className='text-white cursor-pointer'>TV Shows</li>
          <li className='text-white cursor-pointer'>Movies</li>
          <li className='text-white cursor-pointer'>Recently Added</li>
          <li onClick={() => navigate('/wishlist')} className='text-white cursor-pointer'>My List</li>
        </ul>
      </div>
      <div className='flex gap-6 items-center'>
        <img className='h-6' src={search} alt="" />
        <p className='text-white font-semibold'>KIDS</p>
        <img className='h-6' src={notification} alt="" />
        <img onClick={() => navigate('/login')} className='h-10' src="https://i.pinimg.com/originals/0d/dc/ca/0ddccae723d85a703b798a5e682c23c1.png" alt="avatar" />
      </div>
    </div>
  )
}

export default Navbar