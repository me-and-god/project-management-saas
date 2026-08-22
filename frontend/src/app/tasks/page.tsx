import PaginationDiv from "@/features/components/projects/pagination";
import TaskFIlterForm from "@/features/components/tasks/TaskFIlterForm";
import { getProjectsById } from "@/lib/repositories/project.repository";
import { SearchTask, TaskCounts } from "@/lib/repositories/task.repository";
import LoadingSkelton from "@/shared/buttons/loadingSkelton";
import { Priority, Status } from "@prisma/client";
import { LayoutList, Hourglass, ChartSpline, CheckCheck } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

type PageParams = {
    searchParams: Promise<{
        search?:string;
        status?: Status;
        priority?:Priority;
        sort?:string;
        page?:string;
    }>;
};


const AllTaskPage = async({ searchParams, } : PageParams) => {
    const { TotalTasks, PendingTasks, ProgressTasks, CompletedTasks } = await TaskCounts();
    const {search, status, priority, sort, page } = await searchParams;

    const currentPage = Number(page) || 1;

    const { tasks, totalPages } = await SearchTask({search, status, priority, sort, currentPage});



    async function projectName(id:string) {
        const project = await getProjectsById(id);

        return project?.name.toString()
    };


  return (
    <div className="w-full  text-black flex flex-col gap-20 px-10">
      <div className='flex justify-between w-full items-center'>
        <div className='flex flex-col gap-3'>
          <p className='text-5xl font-black'>Tasks</p>
          <p className='font-semibold'>Manage all your Tasks in one place.</p>
        </div>

      </div>

        <div className="flex justify-around">
            <div className="flex flex-col gap-3 items-center p-5 rounded-[5px] bg-gray-200 w-[20%] shadow-[5px_10px_4px_2px_rgba(0,0,0,0.4)] hover:scale-103 hover:shadow-[6px_12px_10px_6px_rgba(0,0,0,0.3)]">
                <LayoutList   className="bg-blue-200  rounded-[5px] p-1" size={40} color="#6594d2" strokeWidth={2.5} />
                <p className="text-2xl font-black">Total Tasks</p>
                <p className="text-4xl font-bold">{TotalTasks}</p>
            </div>

            <div className="flex flex-col gap-3 items-center p-5 rounded-[5px] bg-gray-200 w-[20%] shadow-[5px_10px_4px_2px_rgba(0,0,0,0.4)] hover:scale-103 hover:shadow-[6px_12px_10px_6px_rgba(0,0,0,0.3)]">
                <Hourglass className="bg-red-200  rounded-[5px] p-1" size={40} color="#d44949" strokeWidth={2.5} />
                <p className="text-2xl font-black">Pending</p>
                <p className="text-4xl font-bold">{PendingTasks}</p>
            </div>

            <div className="flex flex-col gap-3 items-center p-5 rounded-[5px] bg-gray-200 w-[20%] shadow-[5px_10px_4px_2px_rgba(0,0,0,0.4)] hover:shadow-[6px_12px_10px_6px_rgba(0,0,0,0.3)] hover:scale-103">
                <ChartSpline className="bg-yellow-200 rounded-[5px] p-1" size={40} color="#d4a149" strokeWidth={2.5} />
                <p className="text-2xl font-black">In Progress</p>
                <p className="text-4xl font-bold">{ProgressTasks}</p>
            </div>

            <div className="flex flex-col gap-3 items-center p-5 rounded-[5px] bg-gray-200 w-[20%] shadow-[5px_10px_4px_2px_rgba(0,0,0,0.4)] hover:scale-103 hover:shadow-[6px_12px_10px_6px_rgba(0,0,0,0.3)]">
                <CheckCheck className="bg-green-200 rounded-[5px] p-1" size={40} color="#49d473" strokeWidth={2.5} />
                <p className="text-2xl font-black">Completed</p>
                <p className="text-4xl font-bold">{CompletedTasks}</p>
            </div>

        </div>
      <TaskFIlterForm/>
            
        <div className="flex flex-col gap-5">
            <div>
                <div className="flex bg-gray-500 text-white px-3">
                            <p className="w-[30%]">Title</p>
                            <p className="w-[20%]">Status</p>
                            <p className="w-[20%]">Priority</p>
                            <p className="w-[30%]">Project</p>
                </div>
            </div>


            <Suspense fallback={LoadingSkelton("tasks")}>

                <div className="flex flex-col gap-3">
                    {
                        tasks.map((task) => (
                            <Link key={task.id} href={`/projects/${task.projectId}/tasks/${task.id}`} className="flex px-2 rounded-[10px] bg-gray-200 hover:bg-gray-300 hover:scale-103">
                                <p className="w-[30%] font-semibold">{task.title}</p>
                                <p className={ `w-[20%] text-[15px] font-bold${task.status === "IN_PROGRESS" ? " text-yellow-500 " : task.status === "PENDING" ? " text-red-500" : " text-green-500"}`}>{task.status}</p>
                                <p className="w-[20%] text-[15px]">{task.priority}</p>
                                <p className="w-[30%]">{projectName(task.projectId)}</p>
                            </Link>
                        ))
                    }
                </div>

    
                            <div>
                                <PaginationDiv currentPage={currentPage} totalPages={totalPages} route="tasks"/>
                            </div>
    
            </Suspense>

        </div>
    </div>
  )
}

export default AllTaskPage;