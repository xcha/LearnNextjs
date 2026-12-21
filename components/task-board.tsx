"use client";

import { useEffect, useMemo, useState } from "react";
import { TaskForm } from "@/components/task-form";
import { TaskList } from "@/components/task-list";
import { Button } from "@/components/ui/button";
import type { Task } from "@/lib/types";

type Filter = "all" | "active" | "done";

export function TaskBoard({ tasks }: { tasks: Task[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const visibleTasks = useMemo(() => {
    if (filter === "active") return tasks.filter((task) => !task.done);
    if (filter === "done") return tasks.filter((task) => task.done);
    return tasks;
  }, [tasks, filter]);

  const remainingCount = useMemo(
    () => tasks.filter((task) => !task.done).length,
    [tasks]
  );

  const doneCount = useMemo(
    () => tasks.filter((task) => task.done).length,
    [tasks]
  );

  useEffect(() => {
    document.title = `我的任务（${remainingCount}）`;
  }, [remainingCount]);

  const emptyText =
    filter === "active"
      ? "没有待办任务。"
      : filter === "done"
        ? "还没有已完成的任务。"
        : "还没有任务，先添加一个吧。";

  return (
    <div className="space-y-6">
      <TaskForm />

      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant={filter === "all" ? "default" : "outline"}
          onClick={() => setFilter("all")}
        >
          全部（{tasks.length}）
        </Button>
        <Button
          size="sm"
          variant={filter === "active" ? "default" : "outline"}
          onClick={() => setFilter("active")}
        >
          待办（{remainingCount}）
        </Button>
        <Button
          size="sm"
          variant={filter === "done" ? "default" : "outline"}
          onClick={() => setFilter("done")}
        >
          已完成（{doneCount}）
        </Button>
      </div>

      <TaskList tasks={visibleTasks} emptyText={emptyText} />
    </div>
  );
}
