import { Prisma } from "@prisma/client";
import { prisma } from "../db/prisma";

// create project
type ProjectData = {
    name: string;
    description?: string;
    ownerId: string;
};

export async function CreateProject({ name, description, ownerId } : ProjectData) {
    return prisma.project.create({
        data: {
            name: name,
            description: description ?? "",
            owner: {
                connect: { id: ownerId }
            },
        },
    });
}




// get all projects
export async function getAllProjectsByUserId( userId: string) {
    return prisma.project.findMany({
        where: {
            ownerId: userId,
        },
    });
}


// get projects by id
export async function getProjectsById(projectId: string) {
    return prisma.project.findUnique({
        where: {id: projectId,},
    });
}



// update projects
type Data = {
    id: string
    name? : string;
    description? :string;
};

export async function UpdateProjectById({id, name, description} : Data) {
    return prisma.project.update({
        where: {
            id,
        },
        data: {
            name: name,
            description: description,
        },
    });
}






// delete projects

type deleteIDs = {
    projectId: string;
    userId: string;
}

export async function DeleteProjectById({projectId , userId } : deleteIDs) {
    return prisma.project.delete({
        where: {
            id: projectId,
            ownerId:userId,
        },
    });
}



// all projects

const PAGE = 4;
type Props = {
        search? : string;
        sort? : string;
        currentPage:number;
};


export async function AllProjects({ search, sort, currentPage }: Props) {
    const where: Prisma.ProjectWhereInput = {};

    if (search) {
        where.OR = [
            {
                name: {
                    contains: search,
                    mode: "insensitive",
                },
            },
            {
                description: {
                    contains: search,
                    mode: "insensitive",
                },
            },
        ];
    }


    // Run both queries concurrently in parallel
    const [projects, totalCount] = await Promise.all([
        prisma.project.findMany({
        where,
        orderBy: {
            createdAt: sort === "oldest" ? "asc" : "desc",
        },
        take: PAGE,
        skip: (currentPage - 1) * PAGE,
        }),

        prisma.project.count({ where }),
    ]);

    // Calculate pages against totalCount (fallback to 1 if count is 0)
    const totalPages = Math.ceil(totalCount / PAGE) || 1;

    return { projects, totalPages };


}