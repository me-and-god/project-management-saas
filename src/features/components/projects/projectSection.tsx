"use server";

import { AllProjects } from "@/lib/repositories/project.repository"
import Link from "next/link";
import PaginationDiv from "./pagination";
import { Suspense } from "react";
import { getAllTasks, getDoneTasks } from "@/lib/repositories/task.repository";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import ProgressBar from "@/shared/ProgressBar";


type PageParams = {
        search : string;
        sort : string;
        currentPage:number;
}

const ProjectSection = async({ search, sort, currentPage }: PageParams) => {
    const { projects, totalPages } = await AllProjects({search, sort, currentPage})

    if (projects.length === 0) {
        return (
            <div className="text-black font-semibold">
                <h1>no matching results found.</h1>
            </div>
        )
    };

    async function getTasks(id:string) {
        const tasks = await getAllTasks(id);

        return tasks.length;
    };


    async function Progress(id:string) {
        const tasks = await getAllTasks(id);
        const doneTasks = await getDoneTasks(id);

        return (((doneTasks.length===0 ? 0 :doneTasks?.length) /(tasks.length===0 ? 0 : tasks?.length) ) * 100).toFixed()
    }

    return (
        <>
            <div className="flex flex-col gap-5 p-5">
                <div className='flex font-black text-[20px]'>
                    <p className='w-[40%]'>Project</p>
                    <p className='w-[10%]'>Tasks</p>
                    <p className='w-[30%]'>Progress</p>
                    <p className='w-[20%]'>Created at</p>
                </div>
                {projects && projects.map(async (project: typeof projects[number]) => (
                    <Link key={project.id} className="flex flex-row items-center bg-gray-200 px-1 hover:bg-gray-400 hover:scale-103 hover:rounded-[15px]" href={`/projects/${project.id}`}>
                        <p className="text-[20px] font-bold w-[40%]">{project.name}</p>
                        <p className="w-[10%]">{getTasks(project.id)}</p>

                        <div className="w-[20%] px-10 flex items-center gap-2">
                            <ProgressBar value={Number(await Progress(project.id))}/>
                            <p >{Progress(project.id)}%</p>
                        </div>
                        <p className="w-[20%]">{project.createdAt.toDateString()}</p>
                    </Link>
                ))}
            <Suspense>
                <PaginationDiv currentPage={currentPage} totalPages={totalPages} route="projects"/>
            </Suspense>
            </div>

        </>
    )
}

export default ProjectSection;