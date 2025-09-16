import React from 'react'

const Video = ({rounded}) => {
  return (
    <div className={`h-full w-full rounded-${rounded} overflow-hidden`}>
      <video className='h-full w-full object-cover' autoPlay loop muted src="/Home.mp4"></video>
    </div>
  )
}

export default Video
