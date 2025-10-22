import React from 'react'

export const Loader: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-cyan-400"></div>
    </div>
  )
}

