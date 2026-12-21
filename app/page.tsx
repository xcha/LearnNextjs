import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-3xl font-bold tracking-tight">我的任务</h1>
      <p className="mt-2 text-muted-foreground">用 Next.js 学习 React 的第一个页面。</p>
      <Button className="mt-6">开始</Button>
    </main>
  );
}
