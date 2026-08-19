

import { getProjectsById } from "@/lib/repositories/project.repository";
import { getAllTasks } from "@/lib/repositories/task.repository";
import { DeleteProjectAction } from "@/features/actions/deleteProject";
import LoadingSkelton from "@/shared/buttons/loadingSkelton";
import { MoveRight, PenLine, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

type PageProps = {
  params: Promise<{projectId: string}>;
};

const Project = async({params,}: PageProps) => {
  const {projectId} = await params;
  const project = await getProjectsById(projectId);
  const tasks = await getAllTasks(projectId);
  
  if (!project) {
    return (
      <div>
        <p>Project not found.</p>
      </div>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {id, name, description, createdAt } = project;
  return (
    <Suspense fallback={LoadingSkelton("project")}>
      
      <div className="flex justify-between items-center p-20">
        <div className="flex flex-col gap-2">
          <p className="text-4xl font-black">{name}</p>
          <p className="font-semibold">{description}</p>
        </div>


          <div className="flex gap-10">
            <Link href={`/projects/${id}/edit`} className="flex gap-1 font-bold py-1 px-3 rounded-[10px] "><PenLine />Edit</Link>
            <form action={DeleteProjectAction.bind(null, id)}>
              <button
                className=" flex gap-1 border-2 border-red-500  text-red-500 font-bold py-1 px-3 rounded-[10px]"
              >
                <Trash2 />
                Delete
              </button>
``          </form>``
          </div>  
      </div>
      <div className="flex justify-around">
        <div className="flex flex-col gap-3">
          <p className="text-2xl font-semibold">Total Tasks</p>
          <p className="text-4xl font-black">{tasks.length}</p>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-2xl font-semibold">In Progress</p>
          <p className="text-4xl font-black">{tasks.length}</p>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-2xl font-semibold">Completed</p>
          <p className="text-4xl font-black">{tasks.length}</p>
        </div>
        <div className="flex flex-col gap-3">
          <p className="text-2xl font-semibold">Progress</p>
          <p className="text-4xl font-black">{tasks.length}</p>
        </div>
      </div>

      <div className="mt-20">
        <div className="flex justify-between p-10  px-20">
          <p className="text-2xl font-bold">Project Tasks</p>
          <Link href={`/projects/${projectId}/tasks/new`} className="bg-blue-900 text-white p-2 px-3 flex gap-1 rounded-[5px]"><Plus/>New Task</Link>
        </div>
        <div className="flex flex-col gap-3 px-20 py-5">
          <div className="flex flex-row justify-around">
            <p className="w-[50%] text-[18px] font-semibold">Task</p>
            <p className="w-[15%] text-[18px] font-semibold">Status</p>
            <p className="w-[15%] text-[18px] font-semibold">Priority</p>
            <p className="w-[20%] text-[18px] font-semibold">Due date</p>
          </div>
          <div className="flex flex-col gap-2 ">
            {
              tasks.map((task)=> (
                <div key={task.id} className="flex flex-row justify-around bg-gray-200 px-1">
                  <p className="w-[50%]">{task.title}</p>
                  <p className={`w-[15%] font-medium   ${task.status === "PENDING" ? " text-red-500 " : task.status === "IN_PROGRESS" ? " text-yellow-500" : " text-green-500"}`}>{task.status}</p>
                  <p className={`w-[15%] font-medium ${task.priority === "HIGH" ? "text-red-500" : task.priority === "MEDIUM" ? "text-yellow-500" : "text-green-500"}`}>{task.priority}</p>
                  <p className="w-[20%]">n/a</p>
                </div>
              ))
            }
            <Link href={`/projects/${projectId}/tasks`} className="mt-20 flex flex-row gap-2 font-mono bg-gray-200 w-fit rounded-[5px] p-1 px-2  focus:scale-90"> <p>view all tasks</p> <MoveRight /></Link>
          </div>
        </div>
      </div>

    </Suspense>
  )
}

export default Project;