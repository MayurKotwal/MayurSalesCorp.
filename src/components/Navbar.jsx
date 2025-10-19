import React, { useState } from 'react'
import { close, logo, menu } from '../assets'
import { navLinks } from '../constants'

const Navbar = () => {

  const [toggle, setToggle] = useState(false)

  return (
    <nav className='w-full flex py-4 justify-between items-center navbar bg-primary px-4 sm:px-6 lg:px-8 shadow-lg'>
      <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
        <div className="flex items-center">
          <img src={logo} alt='Mayur Sales Corporation' className='w-[120px] h-[35px] object-contain mr-3'/>
          <div className="hidden sm:block">
            <h1 className="font-poppins font-bold text-xl text-white leading-tight">
              MAYUR SALES CORP.
            </h1>
            <p className="font-poppins font-medium text-xs text-dimWhite">
              FRP Raw Materials Specialist
            </p>
          </div>
        </div>
        
        <ul className='list-none sm:flex hidden justify-end items-center flex-1'>
          {navLinks.map((nav, i) => (
            <li 
              key={nav.id}
              className={`font-poppins font-medium cursor-pointer text-[15px] ${i === navLinks.length - 1 ? 'mr-0' : 'mr-8'} text-white hover:text-secondary transition-colors duration-300`}
            >
              <a href={`#${nav.id}`} className="relative group">
                {nav.title}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>        
          ))}
        </ul>
        
        <div className='sm:hidden flex flex-1 justify-end items-center'>
          <img
            src={toggle ? close : menu}
            alt='menu'
            className='w-[28px] h-[28px] object-contain cursor-pointer'
            onClick={() => setToggle((previous) => !previous)}
          />
          <div className={`${toggle ? 'flex' : 'hidden'} p-6 bg-primary absolute top-20 right-0 mx-4 my-2 min-w-[160px] rounded-xl sidebar shadow-lg border border-secondary border-opacity-20`}>
            <ul className='list-none flex flex-col justify-end items-center flex-1'>
              {navLinks.map((nav, i) => (
                <li 
                  key={nav.id}
                  className={`font-poppins font-medium cursor-pointer text-[15px] ${i === navLinks.length - 1 ? 'mr-0' : 'mb-4'} text-white hover:text-secondary transition-colors`}
                >
                  <a href={`#${nav.id}`} onClick={() => setToggle(false)}>
                    {nav.title}
                  </a>
                </li>        
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
