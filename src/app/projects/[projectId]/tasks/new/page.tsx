"use server"
import TaskForm from "@/features/components/tasks/new/TaskForm"

type Props = {
    params: Promise<{projectId:string;}>
}

const CreateTaskPage = async({params,}:Props) => {
    const {projectId} = await params;
    

  return (
    <div >
        {TaskForm(projectId)}
    </div>
  )
}

export default CreateTaskPage