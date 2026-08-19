"use server";

import UpdateProjectBtn from "@/shared/buttons/updateBtn";
import Link from "next/link";
import { getTaskById } from "@/lib/repositories/task.repository";
import { UpdateTaskForm } from "./updateTask";

type Props = {
    taskId: string;
    projectId: string;
}

const TaskEditForm = async({taskId, projectId}: Props) => {

    const task = await getTaskById(taskId);
    const title =  task?.title.toString();
    const status = task?.status.toString();
    const priority = task?.priority.toString();

  return (
    <div className='flex flex-col gap-15 p-20'>

      <div className='flex flex-col gap-3'>
        <p className='text-3xl font-black'>Edit Task</p>
        <p className='font-semibold'>Update task details.</p>
      </div>

      <form 
        action={UpdateTaskForm.bind(null, taskId)} 
        className=' flex flex-col gap-5 justify-start'
      >

         
          <div className='flex flex-col gap-3'>
            <label htmlFor="title"  className='font-bold text-2xl'>Task Title</label>
            <input 
              type="text" 
              name='title' 
              autoComplete='off' 
              className=' w-100 ml-5 p-1 font-black px-5 bg-gray-200' 
              defaultValue={title}
            />
          </div>

            <div className='flex flex-col gap-3'>
                <label htmlFor="status" className='font-bold text-2xl'>Status: </label>
                <select name="status" className=' p-1 ml-5 w-100 font-black px-5 bg-gray-200' defaultValue={status}>
                    <option value="">All</option>
                    <option value="PENDING">pending</option>
                    <option value="IN_PROGRESS">in progress</option>
                    <option value="DONE">complete</option>
                </select>
            </div>

            <div className='flex flex-col gap-3'>
            <label htmlFor="priority" className='font-bold text-2xl'>Priority: </label>
            <select name="priority"  className='ml-5 p-1 w-100 font-black px-5 bg-gray-200 ' defaultValue={priority}>
                <option value="">All</option>
                <option value="HIGH">high</option>
                <option value="MEDIUM">medium</option>
                <option value="LOW">low</option>
            </select>
            </div>
          

          <div className='mt-50 flex gap-5 justify-end'>
          <Link href={`/projects/${projectId}/tasks`} className='bg-gray-500 p-2 px-6 rounded-[10px] text-white font-semibold cursor-pointer'>
            cancel
          </Link>
          <UpdateProjectBtn order={"task"}/>
          </div>

      </form>
    </div>
  )
}

export default TaskEditForm;