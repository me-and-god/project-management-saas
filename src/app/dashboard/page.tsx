
import { prisma } from "@/lib/db/prisma";
import { CircleCheckBig, ClipboardList, FolderOpenDot, TrendingUp } from "lucide-react";
import Link from "next/link";


const DashboardPage = async() => {
  
  const [
    totalProjects,
    totalTasks,
    completedTasks,
    progressTasks,
    recentTasks,
    recentProjects,
    user,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.task.count(),
    prisma.task.count({ where: { status: "DONE" } }),
    prisma.task.count({ where: { status: "IN_PROGRESS" } }), // Update "TODO" to match your Prisma enum
    prisma.task.findMany({ take: 3 }),
    prisma.project.findMany({ orderBy: { createdAt: "desc" }, take: 3 }),
    prisma.user.findFirst(),
  ]);

  return (
    <section className="w-full  text-black flex flex-col gap-20 px-10">
      <div className="flex flex-col gap-3">
        <p className="text-3xl font-black">Welcome back, {user?.name} 👋</p>
        <p className="font-semibold">Here&apos;s what&apos;s happening with your projects today.</p>
      </div>
      <div className="flex justify-around">
        <div className="flex items-center gap-5 rounded-[5px] bg-gray-200 w-[20%] justify-center hover:shadow-[5px_10px_4px_2px_rgba(0,0,0,0.4)] hover:scale-103 p-5"> 
          <div className="flex flex-col gap-1 ">
            <p className="text-[20px] font-bold">Projects</p>
            <p className="text-3xl font-black">{totalProjects}</p>
            <p className="font-semibold">Total Projects</p>
          </div>
          <div>
            <FolderOpenDot className="bg-violet-200 rounded-[5px] p-1 text-violet-600" size={35} strokeWidth={4} />
          </div>
        </div>

        <div className="flex items-center gap-5 rounded-[5px] bg-gray-200 w-[20%] hover:shadow-[5px_10px_4px_2px_rgba(0,0,0,0.4)] hover:scale-103 p-5 justify-center"> 
          <div className="flex flex-col gap-1">
            <p className="text-[20px] font-bold">Tasks</p>
            <p className="text-3xl font-black">{totalTasks}</p>
            <p className="font-semibold">Total Tasks</p>
          </div>
          <div>
            <ClipboardList className="bg-green-200 rounded-[5px] p-1 text-green-600 " size={35} strokeWidth={4} />

          </div>
        </div>

        <div className="flex items-center gap-5 rounded-[5px] bg-gray-200 w-[20%] justify-center hover:shadow-[5px_10px_4px_2px_rgba(0,0,0,0.4)] hover:scale-103 p-5"> 
          <div className="flex flex-col gap-1">
            <p className="text-[20px] font-bold">In Progress</p>
            <p className="text-3xl font-black">{progressTasks}</p>
            <p className="font-semibold">Tasks</p>
          </div>
          <div>
            <TrendingUp  className="bg-yellow-200 rounded-[5px] p-1 text-yellow-600" size={35} strokeWidth={4} />
          </div>
        </div>

        <div className="flex items-center gap-5 rounded-[5px] bg-gray-200 w-[20%] justify-center hover:shadow-[5px_10px_4px_2px_rgba(0,0,0,0.4)] hover:scale-103 p-5"> 
          <div className="flex flex-col gap-1">
            <p className="text-[20px] font-bold">Completed</p>
            <p className="text-3xl font-black">{completedTasks}</p>
            <p className="font-semibold">Tasks</p>
          </div>
          <div>
            <CircleCheckBig  className="bg-blue-200 rounded-[5px] p-1 text-blue-600" size={35} strokeWidth={4}/>
          </div>
        </div>

      </div>

      <div className="flex">
        <div className="w-[50%] p-10">
          <div className="flex justify-between">
            <p className="text-[20px] font-bold">Recent Projects</p>
            <Link href={'/projects'} className="bg-violet-200 text-violet-600 font-semibold rounded-[10px] p-1">View all</Link>
          </div>
          <div className="flex flex-col p-10 gap-5">
            {
              recentProjects.map(project => (
                <div key={project.id} className="flex justify-between">
                    <p className="text[18px] font-bold">{project.name}</p>
                    <p className="text-gray-500 font-semibold text-[15px]">{project.createdAt.toDateString()}</p>
                  </div>
              ))
            }
          </div>
        </div>

        <div className="w-[50%] p-10">
          <div className="flex justify-between">
            <p className="text-[20px] font-bold">Recent Tasks</p>
            <Link href={'/tasks'} className="bg-violet-200 text-violet-600 font-semibold rounded-[10px] p-1">View all</Link>
          </div>
          <div className="flex flex-col p-10 gap-5">
            {
              recentTasks.map(task => (
                <div key={task.id} className="flex justify-between items-center">
                    <p className="text[18px] font-bold">{task.title}</p>
                    <p className={`text-[15px] font-semibold w-fit p-1 px-2 rounded-[10px] ${task.status === "IN_PROGRESS" ? "bg-yellow-100 text-yellow-500 " : task.status === "PENDING" ? "bg-red-200 text-red-500" : "bg-green-200 text-green-500"}`}>{task.status}</p>
                  </div>
              ))
            }
          </div>
        </div>



      </div>
    </section>
  );
};

export default DashboardPage;