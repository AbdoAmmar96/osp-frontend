import React from 'react'

export default function Logo({ size = 48, className = '' }) {
  return (
    <div className={`inline-flex items-center ${className}`}>
      <img
        src="/images/3NoSCubvPYMRLvQksIaHVxOhmo.png"
        alt="OSP — قوتنا الناعمة"
        style={{ height: size, width: 'auto' }}
        className="object-contain"
      />
    </div>
  )
}
