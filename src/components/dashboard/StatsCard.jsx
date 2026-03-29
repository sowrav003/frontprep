import React from 'react'

const StatsCard = ({ title, icon, value, description }) => {
  return (
    <div className='w-full max-w-sm rounded-lg border px-6 py-4 shadow-md flex flex-col items-start justify-between gap-2'>
        <div className='w-full flex items-center justify-between gap-2'>
            <h2 className='text-md font-bold'>{title}</h2>
            {icon}
        </div>
        <p className='text-2xl font-bold'>{value}</p>
        <p className='text-muted-foreground text-sm'>{description}</p>
    </div>
  )
}

export default StatsCard