import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { getTasks } from "@/lib/tasks";
export const instant = false;
export default async function TaskDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tasks = await getTasks();
  const task = tasks.find((item) => item.id === id);

  if (!task) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12">
      <Link href="/" className="text-sm text-muted-foreground hover:underline">
        ← 返回任务列表
      </Link>
      <h1 className="mt-4 text-3xl font-bold tracking-tight">{task.title}</h1>
      <div className="mt-3 flex items-center gap-3">
        <Badge variant={task.done ? "default" : "secondary"}>
          {task.done ? "已完成" : "待办"}
        </Badge>
        <span className="text-sm text-muted-foreground">
          创建于 {new Date(task.createdAt).toLocaleDateString("zh-CN")}
        </span>
      </div>
    </main>
  );
}
