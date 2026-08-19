"use client";

import { House, Activity, FolderOpenDot, ClipboardList, ChartNoAxesCombined, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";



const Sidebar = () => {
  const path = usePathname();

  return (
    <section className=" flex flex-col ">
      <div className="flex justify-center p-5 ">
        <p className="text-red-500 text-[30px] font-black underline">Project Manager</p>
      </div>
        <div className={`flex flex-col p-10 gap-10 `}>
          <Link href={'/dashboard'} className={`flex items-center gap-3 ${path.startsWith("/dashboard") ? "bg-gray-500 p-1 px-3 rounded-[20px]" :""}`}>
            <House className="" size={30} fill="" fillOpacity={0.5} color="white" strokeWidth={3}/>
            <p className={`text-2xl font-bold hover:scale-115 ${path.startsWith("/dashboard") && "scale-115"}`}>Dashboard</p>
          </Link>

          <Link href={'/projects'} className={`flex items-center gap-3 ${path.startsWith("/projects") ? "bg-gray-500 p-1 px-3 rounded-[20px]" :""}`}>
            <FolderOpenDot size={30} fill="" fillOpacity={0.5} color="white" strokeWidth={3}/>
            <p className={`text-2xl font-bold hover:scale-115 ${path.startsWith("/projects") && "scale-115"}`}>Projects</p>
          </Link>

          <Link href={'/tasks'} className={`flex items-center gap-3 ${path.startsWith("/tasks") ? "bg-gray-500 p-1 px-3 rounded-[20px]" :""}`}>
            <ClipboardList size={30} fill="" fillOpacity={0.5} color="white" strokeWidth={3}/>
            <p className={`text-2xl font-bold hover:scale-115 ${path.startsWith("/tasks") && "scale-115"}`}>Tasks</p>
          </Link>

          <Link href={'/analytics'} className={`flex items-center gap-3 ${path.startsWith("/analytics") ? "bg-gray-500 p-1 px-3 rounded-[20px]" :""}`}>
            <ChartNoAxesCombined size={30} fill="" fillOpacity={0.5} color="white" strokeWidth={3}/>
            <p className={`text-2xl font-bold hover:scale-115 ${path.startsWith("/analytics") && "scale-115"}`}>Analytics</p>
          </Link>

          <Link href={'/activity'} className={`flex items-center gap-3 ${path.startsWith("/activity") ? "bg-gray-500 p-1 px-3 rounded-[20px]" :""}`}>
            <Activity size={30} fill="" fillOpacity={0.5} color="white" strokeWidth={3}/>
            <p className={`text-2xl font-bold hover:scale-115 ${path.startsWith("/activity") && "scale-115"}`}>Activity</p>
          </Link>

          <Link href={'settings'} className={`flex items-center gap-3 ${path.startsWith("/settings") ? "bg-gray-500 p-1 px-3 rounded-[20px]" :""}`}>
            <Settings size={30} fill="" fillOpacity={0.5} color="white" strokeWidth={3}/>
            <p className={`text-2xl font-bold hover:scale-115 ${path.startsWith("/settings") && "scale-115"}`}>Settings</p>
          </Link>

        </div>
    </section>
  )
}

export default Sidebar;