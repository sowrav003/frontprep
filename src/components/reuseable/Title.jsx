import React from 'react'

const Title = ({title,description}) => {
  return (
    <div className='container px-4 py-8 mx-auto my-8 flex flex-col items-start justify-center'>
        <h1 className='text-4xl font-bold text-center mb-4'>{title}</h1>
        <p className='text-center text-lg text-muted-foreground'>{description}</p>
    </div>
  )
}

export default Title