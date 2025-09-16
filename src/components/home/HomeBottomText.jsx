import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font2]  flex items-center justify-center gap-8 '>
      <Link className='text-[5.5vw] leading-[5vw] border-4 px-4 p-2 mb-2 hover:border-[#D3FD50] hover:text-[#D3FD50] uppercase border-white rounded-full' to='/projects'>Projects</Link>
      <Link className='text-[5.5vw] leading-[5vw] border-4 px-4 p-2 mb-2 hover:border-[#D3FD50] hover:text-[#D3FD50]  uppercase border-white rounded-full' to='/agents'>Agents</Link>
    </div>
  )
}

export default HomeBottomText
