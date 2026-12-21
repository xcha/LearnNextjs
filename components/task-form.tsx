"use client";

import { useActionState, useEffect, useRef } from "react";
import { addTaskAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function TaskForm() {
  const [state, formAction, isPending] = useActionState(addTaskAction, {});
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && inputRef.current) {
        inputRef.current.value = "";
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="space-y-2">
      <form action={formAction} className="flex gap-2">
        <Input
          ref={inputRef}
          name="title"
          className="flex-1"
          placeholder="添加一个任务…"
        />
        <Button type="submit" disabled={isPending}>
          {isPending ? "添加中…" : "添加"}
        </Button>
      </form>
      {state.error ? (
        <p className="text-sm text-destructive">{state.error}</p>
      ) : null}
    </div>
  );
}
