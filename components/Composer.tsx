"use client";

import { useState } from "react";
import type { Post } from "@/lib/db";

export default function Composer({ initialPosts }: { initialPosts: Post[] }) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("saving");
    setError(null);

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, author, body }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        throw new Error(data.error ?? "Failed to publish post.");
      }

      const { post } = (await res.json()) as { post: Post };
      setPosts((prev) => [post, ...prev]);
      setTitle("");
      setAuthor("");
      setBody("");
      setStatus("idle");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div className="grid gap-10 md:grid-cols-[360px_1fr]">
      <section>
        <h2 className="mb-4 text-lg font-semibold">Publish a post</h2>
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="title">
              Title
            </label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="A headline worth reading"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-estrato-500 focus:ring-2 focus:ring-estrato-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="author">
              Author
            </label>
            <input
              id="author"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
              placeholder="Your name"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-estrato-500 focus:ring-2 focus:ring-estrato-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium" htmlFor="body">
              Body
            </label>
            <textarea
              id="body"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              rows={5}
              placeholder="Write your story…"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-estrato-500 focus:ring-2 focus:ring-estrato-100"
            />
          </div>
          <button
            type="submit"
            disabled={status === "saving"}
            className="w-full rounded-md bg-estrato-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-estrato-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "saving" ? "Publishing…" : "Publish"}
          </button>
          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}
        </form>
      </section>

      <section>
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="text-lg font-semibold">Latest posts</h2>
          <span
            className="text-sm text-slate-500"
            data-testid="post-count"
          >
            {posts.length} published
          </span>
        </div>
        <ul className="space-y-4">
          {posts.map((post) => (
            <li
              key={post.id}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-xl font-semibold">{post.title}</h3>
              <p className="mt-0.5 text-sm text-estrato-600">
                by {post.author}
              </p>
              <p className="mt-3 text-slate-700">{post.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
