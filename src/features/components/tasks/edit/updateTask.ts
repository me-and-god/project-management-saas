"use server";

import { UpdateTaskById } from "@/lib/repositories/task.repository";
import { Priority, Status } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function UpdateTaskForm(id:string, formData: FormData ) {
    const title = formData.get("title")?.toString();
    const status = formData.get("status") as Status;
    const priority = formData.get("priority") as Priority;
    

    await UpdateTaskById(id, {title,status,priority});


    revalidatePath(`/projects/${id}/tasks/${id}`);
    redirect(`/projects/${id}/tasks/${id}`);
}