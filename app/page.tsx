import { connection } from "next/server";
import { TaskBoard } from "@/components/task-board";
import { getTasks } from "@/lib/tasks";

export default async function Home() {
  // 告诉 Next：「别在构建时把结果固化，每次请求都重新执行」
  // 不开它的话，pnpm build 时会把当时的 JSON 内容烤进静态页面。
  await connection();
  const tasks = await getTasks();

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">我的任务</h1>
      <p className="mt-2 mb-8 text-muted-foreground">
        数据来自 data/tasks.json，由服务端读取。
      </p>
      <TaskBoard initialTasks={tasks} />
    </main>
  );
}
