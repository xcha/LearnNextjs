import { TaskBoard } from "@/components/task-board";
import type { Task } from "@/lib/types";

const tasks: Task[] = [
  {
    id: "1",
    title: "读完 Next.js 官方教程的 App Router 章节",
    done: true,
    createdAt: "2026-12-18T09:00:00.000Z",
  },
  {
    id: "2",
    title: "写一个 TaskItem 组件",
    done: false,
    createdAt: "2026-12-19T09:00:00.000Z",
  },
  {
    id: "3",
    title: "理解 props 和 children",
    done: false,
    createdAt: "2026-12-20T09:00:00.000Z",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">我的任务</h1>
      <p className="mt-2 mb-8 text-muted-foreground">
        用 Next.js 学习 React 的第一个页面。
      </p>
      <TaskBoard initialTasks={tasks} />
    </main>
  );
}
