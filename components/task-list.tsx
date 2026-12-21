import { TaskItem } from "@/components/task-item";
import type { Task } from "@/lib/types";

export function TaskList({
  tasks,
  onToggle,
  onRemove,
  emptyText = "还没有任务，先添加一个吧。",
}: {
  tasks: Task[];
  onToggle?: (id: string) => void;
  onRemove?: (id: string) => void;
  emptyText?: string;
}) {
  if (tasks.length === 0) {
    return (
      <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
        {emptyText}
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li key={task.id}>
          <TaskItem task={task} onToggle={onToggle} onRemove={onRemove} />
        </li>
      ))}
    </ul>
  );
}
