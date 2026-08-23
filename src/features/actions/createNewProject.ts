"use server";

import { CreateProject } from "@/lib/repositories/project.repository";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";



export async function CreatingProject(
  ownerId: string,
  formData: FormData
) {
  const name = formData.get("name")?.toString();
  const description = formData.get("description")?.toString();
    
  console.log(name)
  if (!name || !ownerId) {
    throw new Error("Missing required fields");
  }

  await CreateProject({
    name,
    description,
    ownerId,
  });

    revalidatePath("/projects");
    redirect("/projects");

}