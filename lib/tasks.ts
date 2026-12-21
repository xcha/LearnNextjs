import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Task } from "@/lib/types";

const dataFile = path.join(process.cwd(), "data", "tasks.json");// 任务数据文件路径

export async function getTasks(): Promise<Task[]> {
  try {
    const raw = await readFile(dataFile, "utf8");
    return JSON.parse(raw) as Task[];
  } catch (error) {
    // 文件还不存在时当作空列表；JSON 语法错误则继续抛出，交给 error.tsx
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }
}
