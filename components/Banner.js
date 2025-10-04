import { HeartHandshake } from 'lucide-react'
import React from 'react'

const Banner = () => {
  return (
    <div className='flex flex-col justify-center items-center gap-4 bg-gradient-to-r from-blue-400 to-blue-500 py-15 mt-25'>
        <HeartHandshake size={60} color='white' />
       <h1 className='text-4xl text-white font-bold'>Supporting Refugees and Asylum Seekers</h1>
        </div>
  )
}

export default Banner