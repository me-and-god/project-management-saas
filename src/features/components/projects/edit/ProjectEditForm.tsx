"use server";

import { getProjectsById } from "@/lib/repositories/project.repository"
import { UpdateForm } from "./updateFormAction";
import UpdateProjectBtn from "@/shared/buttons/updateBtn";
import Link from "next/link";

type Props = {
    projectId: string;
}

const ProjectEditForm = async({projectId,}: Props) => {

    const project = await getProjectsById(projectId);
    const name =  project?.name.toString();
    const description =  project?.description?.toString();

  return (
    <div className='flex flex-col gap-15 p-20'>

      <div className='flex flex-col gap-3'>
        <p className='text-3xl font-black'>Create New Project</p>
        <p className='font-semibold'>Add a new project   to get started.</p>
      </div>
      <form 
        action={UpdateForm.bind(null, projectId)} 
        className=' flex flex-col gap-5 justify-start'
      >

         
          <div className='flex flex-col gap-3'>
            <label htmlFor="name"  className='font-bold text-2xl'>Project Name</label>
            <input 
              type="text" 
              name='name' 
              autoComplete='off' 
              className=' w-100 p-1 font-black px-5 bg-gray-200' 
              defaultValue={name}
            />
          </div>

          <div className='flex flex-col gap-3'>
            <label htmlFor="description" className='font-bold text-2xl'>Description</label>
            <input 
              type="text" 
              name='description' 
              autoComplete='off' 
              className=' p-1 w-100 font-black px-5 bg-gray-200' 
              defaultValue={description}
            />
          </div>

          <div className='mt-50 flex gap-5 justify-end'>
          <Link href={`/projects/${projectId}`} className='bg-gray-500 p-2 px-6 rounded-[10px] text-white font-semibold cursor-pointer'>
            cancel
          </Link>
          <UpdateProjectBtn order={"project"}/>
          </div>

      </form>
    </div>
  )
}

export default ProjectEditForm;