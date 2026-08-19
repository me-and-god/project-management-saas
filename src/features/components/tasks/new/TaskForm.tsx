

import CreateProjectBtn from "@/shared/buttons/createBtn";

import { CreateTask } from "../CreateNewTask";
import Link from "next/link";




const TaskForm = (projectId:string) => {


  return (
    <>
    <div className='flex flex-col gap-15 p-20'>

      <div className='flex flex-col gap-3'>
        <p className='text-3xl font-black'>Create New Task</p>
        <p className='font-semibold'>Add a new task to your project.</p>
      </div>
      <form 
        action={CreateTask.bind(null, projectId)} 
        className=' flex flex-col gap-5 justify-start'
      >

         
          <div className='flex flex-col gap-3'>
            <label htmlFor="title"  className='font-bold text-2xl'>Task Title</label>
            <input 
              type="text" 
              name='title' 
              autoComplete='off' 
              className=' w-100 p-1 font-black px-5 bg-gray-200' 
              placeholder='Enter Task Title'
            />
          </div>



            <div className='flex flex-col gap-3'>
                <label htmlFor="status" className='font-bold text-2xl'>Status: </label>
                <select name="status" className=' p-1 w-100 font-black px-5 bg-gray-200'>
                    <option value="">All</option>
                    <option value="PENDING">pending</option>
                    <option value="IN_PROGRESS">in progress</option>
                    <option value="DONE">complete</option>
                </select>
            </div>

            <div className='flex flex-col gap-3'>
            <label htmlFor="priority" className='font-bold text-2xl'>Priority: </label>
            <select name="priority"  className=' p-1 w-100 font-black px-5 bg-gray-200 '>
                <option value="">All</option>
                <option value="HIGH">high</option>
                <option value="MEDIUM">medium</option>
                <option value="LOW">low</option>
            </select>
            </div>

          <div className='mt-50 flex gap-5 justify-end'>
            <Link href={`/projects/${projectId}/tasks`} className='bg-gray-500 p-2 px-6 rounded-[10px]  font-semibold cursor-pointer'>
                Cancel
            </Link>
            <CreateProjectBtn order={"Task"}/>
          </div>

      </form>
    </div>
    </>
  )
}

export default TaskForm