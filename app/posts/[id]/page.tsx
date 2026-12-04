
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPost, getPosts } from "@/lib/api";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { id } = await params;

  const post = await getPost(id);

  if (!post) {
    return {
      title: "Post Not Found",
      description: "The requested article could not be found.",
    };
  }

  const description =
    post.body.slice(0, 155) + "...";

  return {
    title: post.title,
    description,
    keywords: [
      "blog",
      "article",
      `post ${post.id}`,
      post.title,
    ],
    openGraph: {
      title: post.title,
      description,
      type: "article",
      url: `/posts/${post.id}`,
    },
    twitter: {
      card: "summary",
      title: post.title,
      description,
    },
    alternates: {
      canonical: `/posts/${post.id}`,
    },
  };
}

// Optional: pre-generate all post pages at build time
export async function generateStaticParams() {
  const posts = await getPosts();

  return posts.map((post) => ({
    id: String(post.id),
  }));
}

export default async function PostDetailPage({
  params,
}: Props) {
  const { id } = await params;

  const post = await getPost(id);

  if (!post) {
    notFound();
  }

  return (
    <article className="container article-page">
      <Link href="/posts" className="back-link">
        ← Back to Articles
      </Link>

      <span className="eyebrow">
        ARTICLE #{post.id}
      </span>

      <h1>{post.title}</h1>

      <div className="article-meta">
        <span>Author ID: {post.userId}</span>
        <span>Post ID: {post.id}</span>
      </div>

      <div className="article-content">
        <p>{post.body}</p>

        <p>
          Every great idea starts with curiosity.
          Keep exploring, learning, and discovering
          new perspectives through the stories you read.
        </p>
      </div>

      <Link href="/posts" className="btn">
        Explore More Articles
      </Link>
    </article>
  );
}
