import type { Task } from "@/lib/types";

export const sampleTasks: Task[] = [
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
