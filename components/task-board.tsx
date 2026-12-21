"use client";

import { useEffect, useMemo, useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TaskList } from "@/components/task-list";
import type { Task } from "@/lib/types";

type Filter = "all" | "active" | "done";

export function TaskBoard({ initialTasks }: { initialTasks: Task[] }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const visibleTasks = useMemo(() => {
    if (filter === "active") return tasks.filter((task) => !task.done);
    if (filter === "done") return tasks.filter((task) => task.done);
    if (filter === "all") return tasks;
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

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setTitle("");
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmed = title.trim();
    if (!trimmed) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: trimmed,
      done: false,
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [...prev, newTask]);
    setTitle("");
  }

  function handleToggle(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function handleRemove(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  const emptyText =
    filter === "active"
      ? "没有待办任务。"
      : filter === "done"
        ? "还没有已完成的任务。"
        : "还没有任务，先添加一个吧。";

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          className="flex-1"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="添加一个任务…"
        />
        <Button type="submit">添加</Button>
      </form>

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

      <TaskList
        tasks={visibleTasks}
        onToggle={handleToggle}
        onRemove={handleRemove}
        emptyText={emptyText}
      />
    </div>
  );
}
