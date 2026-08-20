import { Loader } from 'lucide-react'


const LoadingSkelton = (key: string) => {
  return (
    <div className='flex justify-center items-center  text-black'>
        <div className='flex flex-col gap-5 items-center'>
            <Loader size={70} className='animate-spin'/>
            <p className='text-2xl font-semibold'> Loading {key} . . .</p>
        </div>
    </div>
  )
}

export default LoadingSkelton