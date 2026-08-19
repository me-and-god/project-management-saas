

import { CreatingProject } from '@/features/actions/createNewProject';
import CreateProjectBtn from '@/shared/buttons/createBtn'
import Link from 'next/link';

type Props = {
  ownerId : string;
};

const NewProjectForm =  ({ ownerId }: Props) => {


  return (
    <>
    <div className='flex flex-col gap-15 p-20'>

      <div className='flex flex-col gap-3'>
        <p className='text-3xl font-black'>Create New Project</p>
        <p className='font-semibold'>Add a new project   to get started.</p>
      </div>
      <form 
        action={CreatingProject.bind(null, ownerId)} 
        className=' flex flex-col gap-5 justify-start'
      >

         
          <div className='flex flex-col gap-3'>
            <label htmlFor="name"  className='font-bold text-2xl'>Project Name</label>
            <input 
              type="text" 
              name='name' 
              autoComplete='off' 
              className=' w-100 p-1 font-black px-5' 
              placeholder='Enter project name'
            />
          </div>

          <div className='flex flex-col gap-3'>
            <label htmlFor="description" className='font-bold text-2xl'>Description</label>
            <input 
              type="text" 
              name='description' 
              autoComplete='off' 
              className=' p-1 w-100 font-black px-5' 
              placeholder='Enter project description (optional)'
            />
          </div>

          <div className='mt-50 flex gap-5 justify-end'>
          <Link href={"/projects"} className='bg-gray-500 p-2 px-6 rounded-[10px] text-white font-semibold cursor-pointer'>
            cancel
          </Link>
          <CreateProjectBtn order={"Project"}/>
          </div>

      </form>
    </div>
    </>
  )
}

export default NewProjectForm