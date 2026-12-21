import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col items-start px-6 py-12">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight">页面不存在</h1>
      <p className="mt-2 text-muted-foreground">
        你要找的页面或任务可能已被删除。
      </p>
      <Button render={<Link href="/" />} className="mt-6">
        返回首页
      </Button>
    </main>
  );
}
