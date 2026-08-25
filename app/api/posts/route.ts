import { NextResponse } from "next/server";
import { createPost, listPosts } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ posts: listPosts() });
}

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { title, author, body } = (payload ?? {}) as Record<string, unknown>;

  if (
    typeof title !== "string" ||
    typeof author !== "string" ||
    typeof body !== "string" ||
    !title.trim() ||
    !author.trim() ||
    !body.trim()
  ) {
    return NextResponse.json(
      { error: "title, author, and body are required." },
      { status: 400 },
    );
  }

  const post = createPost({
    title: title.trim(),
    author: author.trim(),
    body: body.trim(),
  });

  return NextResponse.json({ post }, { status: 201 });
}
