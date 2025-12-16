import React, { useEffect, useRef, useState } from 'react'
import logo from '../assets/logo.svg'
import theme_pattern from '../assets/theme_pattern.svg'
import nav_underline from '../assets/nav_underline.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import menu_open from '../assets/menu_open.svg'
import menu_close from '../assets/menu_close.svg'

const Navbar = () => {
  const menuRef = useRef(null)
  const [loading, setLoading] = useState(true)
  const [menu, setMenu] = useState("Home")

  // Skeleton loading
  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 900)
  }, [])

  // Menu open/close
  const openMenu = () => {
    menuRef.current.style.right = "0"
  }

  const closeMenu = () => {
    menuRef.current.style.right = "-200px"
  }

  if (loading) {
    return (
      <div className='border-b border-b-gray-600 flex items-center justify-between px-6 sm:px-16 h-20'>
        <div className='relative'>
          <div className='rounded-full w-16 h-16 bg-gray-600'></div>
        </div>
        <ul className='hidden md:flex gap-10 text-xl'>
          {[...Array(5)].map((_, i) => (
            <li key={i} className='h-10 w-28 bg-gray-600 rounded-full'></li>
          ))}
        </ul>
        <div className='bg-[linear-gradient(267deg,#DA7C25_0.36%,#B923E1_102.06%)] h-10 w-32 rounded-full'></div>
      </div>
    )
  }






  return (
    <div className='border-b border-b-gray-900 flex gap-4 items-center justify-between px-6  md:px-16  h-20 bg-[#161513] sticky top-0 left-0 z-50'>

      {/* Logo */}
      <div className='relative flex items-center'>
        <h1 className='text-5xl md:text-6xl lg:text-7xl font-medium'>𝓡</h1>
        <img
          className='absolute -right-1 -bottom-2 -z-10 h-5 md:h-9 lg:h-10'
          src={theme_pattern}
          alt='pattern'
        />
      </div>

      {/* Mobile Menu Open Button */}
      <img
        src={menu_open}
        onClick={openMenu}
        className='md:hidden cursor-pointer w-8 h-8'
        alt='open menu'
      />

      {/* Menu Links */}
      <ul
        ref={menuRef}
        className='flex flex-col md:flex-row gap-8 md:gap-14 text-lg md:text-xl fixed md:static top-0 right-[-200px] bg-[#161513] md:bg-transparent h-full md:h-auto w-[200px] md:w-auto items-start md:items-center px-6 pt-20 md:pt-0 transition-all duration-500 ease-in-out'
      >
        {/* Mobile Menu Close Button */}
        <img
          src={menu_close}
          onClick={closeMenu}
          className='md:hidden absolute top-6 right-6 w-8 h-8 cursor-pointer'
          alt='close menu'
        />

        {[
          { name: "Home", href: "#home", offset: 70 },
          { name: "Skills", href: "#skills", offset: 90 },
          { name: "Experience", href: "#experience", offset: 80 },
          { name: "Works", href: "#works", offset: 80 },
          { name: "Contact", href: "#contact", offset: 50 },
        ].map((item) => (
          <li
            key={item.name}
            className='flex  md:font-medium flex-col gap-1 cursor-pointer'
            onClick={() => {
              setMenu(item.name)
              closeMenu()
            }}
          >
            <AnchorLink offset={item.offset} href={item.href}>
              <p>{item.name}</p>
            </AnchorLink>
            {menu === item.name && (
              <img src={nav_underline} alt='underline' className='mx-auto h-fit' />
            )}
          </li>
        ))}
      </ul>

      {/* Button */}
      <AnchorLink offset={50} href='#contact'> <div className='hidden lg:block bg-[linear-gradient(267deg,#DA7C25_0.36%,#B923E1_102.06%)] md:px-3 md:py-1 lg:px-5 lg:py-3 text-lg font-medium cursor-pointer rounded-full hover:scale-105 duration-300'>
        Connect with me
      </div>
      </AnchorLink>
    </div>
  )
}

export default Navbar
