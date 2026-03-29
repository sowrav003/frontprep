import { ArrowRight, Target } from 'lucide-react'
import React from 'react'
import { Button } from '../ui/button'
import { useRouter } from 'next/navigation';


const DashCard = ({title,description,icon}) => {
  const router = useRouter();
  return (
    < div className='w-full rounded-lg border px-6 py-4 shadow-md flex flex-col items-start justify-between gap-4'>
      {icon}
      <h2 className='text-2xl font-bold'>{title}</h2>
      <p className='text-sm'>{description}</p>
      <Button variant="outline" size="lg" className="flex justify-between items-center w-full text-md hover:bg-blue-100" onClick={() => router.push("/quiz")}>
        Get Started
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </div>
  )
}

export default DashCard