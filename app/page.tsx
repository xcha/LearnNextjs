import { TaskBoard } from "@/components/task-board";
import { sampleTasks } from "@/lib/sample-tasks";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">我的任务</h1>
      <p className="mt-2 mb-8 text-muted-foreground">
        用 Next.js 学习 React 的第一个页面。
      </p>
      <TaskBoard initialTasks={sampleTasks} />
    </main>
  );
}
