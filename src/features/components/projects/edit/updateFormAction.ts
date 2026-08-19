"use server";

import { UpdateProjectById } from "@/lib/repositories/project.repository";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function UpdateForm(id:string, formData: FormData ) {
    const name = formData.get("name")?.toString();
    const description = formData.get("description")?.toString();


    await UpdateProjectById({id, name, description});


    revalidatePath(`/projects/${id}`);
    redirect(`/projects/${id}`);
}