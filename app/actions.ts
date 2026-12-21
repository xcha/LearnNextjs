"use server";

import { revalidatePath } from "next/cache";
import { addTask, deleteTask, toggleTask } from "@/lib/tasks";

export type FormState = { error?: string };

export async function addTaskAction(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const title = String(formData.get("title") ?? "").trim();
  if (!title) {
    return { error: "请输入任务标题" };
  }

  await addTask(title);
  revalidatePath("/");
  return {};
}

export async function toggleTaskAction(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await toggleTask(id);
  revalidatePath("/");
}

export async function deleteTaskAction(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await deleteTask(id);
  revalidatePath("/");
}
