import TaskSearchForm from "@/features/components/tasks/TaskSearchForm";
import { getProjectsById } from "@/lib/repositories/project.repository";
import { FilteredTask } from "@/lib/repositories/task.repository";
import { Plus } from "lucide-react";
import Link from "next/link";


type PageProps = {
  params: Promise<{ projectId: string }>;
  searchParams: Promise<{
    search?: string;
    status?: string;
    priority?: string;
    sort?: string;
  }>;
};


const TasksPage = async({ params, searchParams }: PageProps) => {
  const {projectId} = await params;
  const project = await getProjectsById(projectId);
  const { search, status, priority, sort } = await searchParams;


  const tasks = await FilteredTask( { search, status, priority, sort, projectId });


  return (
    <>
    <div className="p-10 px-15">

      <div className="flex justify-between items-center">
        <div>
          <p className="text-4xl font-black">Tasks</p>
          <p className="text-[18px] mt-3">Manage tasks for {project?.name}</p>
        </div>
        <div>
          <Link href={`/projects/${projectId}/tasks/new`} className="bg-blue-900 text-white p-2 px-3 flex gap-1 rounded-[5px]"><Plus/>New Task</Link>
        </div>
      </div>

      <div>
        <TaskSearchForm projectId={projectId}/>
      </div>

      <div className="flex mt-20 text-[20px] font-medium p-10">
        <p className="w-[50%]">Task</p>
        <p className="w-[15%]">Status</p>
        <p className="w-[15%]">Priority</p>
        <p className="w-[20%]">Due date</p>
      </div>

      <div className="flex flex-col gap-3  px-10">
        {
          tasks.map((task) => (
            <Link href={`/projects/${projectId}/tasks/${task.id}`} key={task.id} className="flex bg-gray-200 p-1 px-2 hover:scale-103 hover:rounded-[5px] hover:bg-gray-300">
              <p className="w-[50%]">{task.title}</p>
              <p className={`w-[15%] font-semibold ${task.status == "IN_PROGRESS" ? "text-yellow-400" : task.status == "DONE" ? "text-green-400" : "text-red-500"}`}>{task.status}</p>
              <p className={`w-[15%] font-semibold ${task.priority == "MEDIUM" ? "text-yellow-400" : task.priority == "LOW" ? "text-green-400" : "text-red-500"}`}>{task.priority}</p>
              <p className="w-[20%]">n/a</p>
            </Link>
          ))
        }
      </div>
    </div>

    </>
  )
}

export default TasksPage;