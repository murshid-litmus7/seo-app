
import Link from "next/link";
import type { Post } from "@/lib/api";

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="post-card">
      <span className="post-number">
        POST #{post.id}
      </span>

      <h2>{post.title}</h2>

      <p>{post.body}</p>

      <Link href={`/posts/${post.id}`} className="read-more">
        Read Article →
      </Link>
    </article>
  );
}
