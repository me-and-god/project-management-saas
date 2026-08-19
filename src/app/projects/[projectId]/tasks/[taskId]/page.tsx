import TaskButtons from "@/features/components/tasks/Taskbuttons";
import { getProjectsById } from "@/lib/repositories/project.repository";
import { getTaskById } from "@/lib/repositories/task.repository";


type PageProps = {
  params: Promise<{
    projectId: string;
    taskId: string;
  }>,
};

const Task = async({params, }: PageProps) => {
  const {projectId, taskId} = await params;
  const project = await getProjectsById(projectId);
  const task = await getTaskById(taskId);

  return (
    <div className="p-10">
      <div className="flex justify-around items-center">
        <div className="w-[50%] flex justify-center">
          <p className="text-6xl font-black">{task?.title}</p>
        </div>
        <div className="w-[50%] flex justify-center">
          <p className={`p-1 rounded-[5px] w-fit font-black px-2 ${task?.status === "IN_PROGRESS" ? "bg-yellow-200 text-yellow-500" : task?.status === "DONE" ? "bg-green-200 text-green-500" : "bg-red-200 text-red-500"}`}>{task?.status}</p>
        </div>
      </div>

      <div className="mt-20 p-10 flex flex-col gap-10">
        <div className="flex gap-50">
          <p className="text-2xl font-semibold text-gray-500">Project</p>
          <p className="text-3xl font-bold">{project?.name}</p>
        </div>

        <div className="flex gap-50">
          <p className="text-2xl font-semibold text-gray-500">Priority</p>
          <p className={`text-3xl font-bold ${task?.priority === "HIGH" ? "text-red-500" : task?.priority === "MEDIUM" ? "text-yellow-500" : "text-green-500"}`}>{task?.priority}</p>
        </div>

        <div className="flex gap-50">
          <p className="text-2xl font-semibold text-gray-500">Due date</p>
          <p className="text-3xl font-bold">n/a</p>
        </div>
      </div>


      <TaskButtons projectId={projectId} taskId={taskId}/>

    </div>
  )
}

export default Task