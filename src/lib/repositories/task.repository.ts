import { Status,Priority, Prisma } from "@prisma/client";
import { prisma } from "../db/prisma";


// create task
type TaskProps = {
    title: string;
    status: Status;
    priority: Priority;
    projectId: string;
}
export async function CreateNewTask({title, status, priority, projectId} : TaskProps) {
    return prisma.task.create({
        data: {
            title: title,
            status: status,
            priority: priority,
            project: {
                connect : {id: projectId},
            },
        },
    })
}



// get all tasks by project id
export async function getAllTasks(projectId:string) {
    return prisma.task.findMany({
        where: {
            projectId: projectId,
        },
    })
}


// get done tasks
export  async function getDoneTasks(projectId:string) {
    return prisma.task.findMany({
        where:{
            projectId:projectId,
            status:"DONE",
        },
    })
}

// get task by id
export async function getTaskById(id: string) {
    return prisma.task.findUnique({
        where: {id,},
    });
}



// update task
type UpdateTaskProps = {
    title? : string;
    status? : Status;
    priority? : Priority;
}
export async function UpdateTaskById(id: string , data: UpdateTaskProps) {
    return prisma.task.update({
        where: {id,},
        data: {
            title: data.title,
            status: data.status,
            priority: data.priority,
        },
    });
}



// delete task by taskId
type Props = {
    projectId: string;
    taskId: string;
};

export async function DeleteTask({projectId, taskId} : Props) {
    return await prisma.task.deleteMany({
        where:{id:taskId, projectId:projectId},
    })
}






// filted tasks 
type FilterProps = {
    search?: string;
    status?: string;
    priority?: string;
    sort?:string;
    projectId?:string;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function FilteredTask( {search, status, priority, sort, projectId } : FilterProps) {
    const where: Prisma.TaskWhereInput = {};

    where.projectId = projectId;
    if (search) {
        where.OR = [
            {
                title: {
                    contains: search,
                    mode:"insensitive",
                },
            },
        ]
    };

    if (status) {
        where.status = status as Status;
    };

    if (priority) {
        where.priority = priority as Priority;
    }

    return prisma.task.findMany({
        where,
    })
}





// Tasks counts
export async function TaskCounts() {
    const TotalTasks = await prisma.task.count();
    const PendingTasks = await prisma.task.count({
        where: {
            status:"PENDING"
        }
    });
    const ProgressTasks = await prisma.task.count({
        where: {
            status: "IN_PROGRESS"
        }
    });
    const CompletedTasks = await prisma.task.count({
        where: {
            status: "DONE"
        }
    });

    return {
        TotalTasks,
        PendingTasks,
        ProgressTasks,
        CompletedTasks
    };
}



// filted tasks 
type SearchProps = {
    search?: string;
    status?: string;
    priority?: string;
    sort?:string;
    currentPage?: number;
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function SearchTask( {search, status, priority, sort, currentPage } : SearchProps) {
    const where: Prisma.TaskWhereInput = {};

    if (search) {
        where.OR = [
            {
                title: {
                    contains: search,
                    mode:"insensitive",
                },
            },
        ]
    };

    if (status) {
        where.status = status as Status;
    };

    if (priority) {
        where.priority = priority as Priority;
    }

    const [tasks, totalCount] = await Promise.all([

        prisma.task.findMany({
            where,
            take: 4,
            skip: ((currentPage ?? 1) - 1) * 4,
        }),

        prisma.task.count({where,})
    ]
    )
    
    const totalPages = Math.ceil(totalCount / 4) || 1;

    return { tasks, totalPages}
}