"use server"

import TaskEditForm from "@/features/components/tasks/edit/taskEditForm";

type Props = {
    params: Promise<{
        projectId:string;
        taskId:string;
    }>
};


const EditTask = async({params,}:Props) => {

    const {projectId, taskId} = await params;


  return (
    <TaskEditForm taskId={taskId} projectId={projectId}/>
  )
}

export default EditTask