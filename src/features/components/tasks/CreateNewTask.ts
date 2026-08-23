"use server";

import { CreateNewTask } from "@/lib/repositories/task.repository";
import { Priority, Status } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function CreateTask( projectId:string, formData: FormData) {
        const title = formData.get("title")?.toString() ?? "";
        const priority = (formData.get("priority")?.toString() ?? "") as Priority;
        const status = (formData.get("status")?.toString() ?? "") as Status;


        await CreateNewTask({title, status, priority, projectId});

        revalidatePath(`/projects/${projectId}/tasks/`);
        redirect(`/projects/${projectId}/tasks/`);
        }
