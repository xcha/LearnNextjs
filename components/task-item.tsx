import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Task } from "@/lib/types";

export function TaskItem({ task }: { task: Task }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between gap-3 text-base">
          <span>{task.title}</span>
          <Badge variant={task.done ? "default" : "secondary"}>
            {task.done ? "已完成" : "待办"}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          创建于 {new Date(task.createdAt).toLocaleDateString("zh-CN")}
        </p>
      </CardContent>
    </Card>
  );
}
