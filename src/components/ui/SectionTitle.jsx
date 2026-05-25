import React from 'react'

export default function SectionTitle({ children, align = 'end', size = 'lg', className = '' }) {
  const sizeClass =
    size === 'xl' ? 'text-4xl md:text-5xl lg:text-6xl' :
    size === 'lg' ? 'text-3xl md:text-4xl lg:text-5xl' :
                    'text-2xl md:text-3xl'
  const alignClass = align === 'center' ? 'text-center' :
                     align === 'start'  ? 'text-start' :
                                          'text-right'
  return (
    <h2
      className={`section-title kashida ${sizeClass} ${alignClass} ${className}`}
    >
      {children}
    </h2>
  )
}
