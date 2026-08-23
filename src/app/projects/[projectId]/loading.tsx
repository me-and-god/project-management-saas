import { Loader } from 'lucide-react'


const Loading = () => {
  return (
    <div className='flex justify-center items-center h-screen text-white'>
        <div className='flex flex-col gap-5 items-center'>
            <Loader size={70} className='animate-spin'/>
            <p className='text-2xl font-semibold'> Loading ...</p>
        </div>
    </div>
  )
}

export default Loading