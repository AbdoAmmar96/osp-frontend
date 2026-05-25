import React from 'react'

export default function PageHero({ title, bg }) {
  return (
    <div
      className="relative bg-osp-green-800 text-white py-14 md:py-20 overflow-hidden"
      style={
        bg
          ? {
              backgroundImage:
                `linear-gradient(rgba(31,66,34,0.78), rgba(31,66,34,0.85)), url(${bg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : { backgroundColor: '#2d5d31' }
      }
    >
      <div className="container-page relative z-10 text-center">
        <h1 className="font-kufi font-bold text-3xl md:text-4xl lg:text-5xl tracking-wider">
          {title}
        </h1>
      </div>
    </div>
  )
}
