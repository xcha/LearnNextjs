import Link from "next/link";
import { deleteTaskAction, toggleTaskAction } from "@/app/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Task } from "@/lib/types";

export function TaskItem({ task }: { task: Task }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">
          <Link href={`/tasks/${task.id}`} className="hover:underline">
            {task.title}
          </Link>
        </CardTitle>
        <CardDescription>
          创建于 {new Date(task.createdAt).toLocaleDateString("zh-CN")}
        </CardDescription>
      </CardHeader>
      <CardFooter className="flex flex-wrap items-center gap-2">
        <Badge variant={task.done ? "default" : "secondary"}>
          {task.done ? "已完成" : "待办"}
        </Badge>
        <form action={toggleTaskAction}>
          <input type="hidden" name="id" value={task.id} />
          <Button type="submit" variant="outline" size="sm">
            {task.done ? "标记未完成" : "标记完成"}
          </Button>
        </form>
        <form action={deleteTaskAction}>
          <input type="hidden" name="id" value={task.id} />
          <Button type="submit" variant="destructive" size="sm">
            删除
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
