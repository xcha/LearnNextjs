import Link from "next/link";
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

export function TaskItem({
  task,
  onToggle,
  onRemove,
}: {
  task: Task;
  onToggle?: (id: string) => void;
  onRemove?: (id: string) => void;
}) {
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
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onToggle?.(task.id)}
        >
          {task.done ? "标记未完成" : "标记完成"}
        </Button>
        <Button
          type="button"
          variant="destructive"
          size="sm"
          onClick={() => onRemove?.(task.id)}
        >
          删除
        </Button>
      </CardFooter>
    </Card>
  );
}
