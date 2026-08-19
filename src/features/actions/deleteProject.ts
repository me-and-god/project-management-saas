"use server";

import { DeleteProjectById } from "@/lib/repositories/project.repository";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function DeleteProjectAction(id: string) {
  await DeleteProjectById(id);

  revalidatePath("/projects");
  redirect("/projects");
}