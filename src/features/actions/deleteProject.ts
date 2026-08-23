"use server";

import { DeleteProjectById } from "@/lib/repositories/project.repository";
import { getFilterUsers } from "@/lib/repositories/user.repository";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function DeleteProjectAction(projectId: string) {
  const user = await getFilterUsers("routhsuprakash1@gmail.com");

  if (user) {
    const userId = user?.id.toString()
    await DeleteProjectById({projectId, userId});
  }

  revalidatePath("/projects");
  redirect("/projects");
}