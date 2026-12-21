export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12">
      <div className="h-9 w-40 animate-pulse rounded-md bg-muted" />
      <div className="mt-3 h-4 w-64 animate-pulse rounded-md bg-muted" />
      <div className="mt-8 space-y-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-xl border bg-muted/40" />
        ))}
      </div>
    </main>
  );
}
