import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import type { Task } from "@/lib/types";

const dataFile = path.join(process.cwd(), "data", "tasks.json");// 任务数据文件路径

export async function getTasks(): Promise<Task[]> {

  // await new Promise((r) => setTimeout(r, 1000));// 模拟异步操作，1 秒后返回结果
  // throw new Error("测试错误")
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

async function writeTasks(tasks: Task[]): Promise<void> {
  await mkdir(path.dirname(dataFile), { recursive: true });// 确保目录存在，递归创建
  await writeFile(dataFile, JSON.stringify(tasks, null, 2), "utf8");// 写入 JSON 字符串，缩进 2 个空格;
}

export async function addTask(title: string): Promise<void> {
  const tasks = await getTasks();
  tasks.push({
    id: crypto.randomUUID(),
    title,
    done: false,
    createdAt: new Date().toISOString(),
  })
  await writeTasks(tasks);
}

export async function toggleTask(id: string): Promise<void> {
  const tasks = await getTasks();
  await writeTasks(
    tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
  )
}

export async function deleteTask(id: string): Promise<void> {
  const tasks = await getTasks();
  await writeTasks(tasks.filter((task) => task.id !== id));
}