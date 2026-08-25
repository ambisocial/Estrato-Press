import { listPosts } from "@/lib/db";
import Composer from "@/components/Composer";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const initialPosts = listPosts();

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-12">
      <header className="mb-10 border-b border-slate-200 pb-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-estrato-600 font-bold text-white">
            E
          </span>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Estrato-Press</h1>
            <p className="text-sm text-slate-500">
              A modern, layered publishing platform.
            </p>
          </div>
        </div>
      </header>

      <Composer initialPosts={initialPosts} />
    </main>
  );
}
