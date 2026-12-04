
import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/api";
import PostCard from "../components/Postcard";

type Props = {
  searchParams: Promise<{
    page?: string;
  }>;
};

const POSTS_PER_PAGE = 10;

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { page } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);

  const posts = await getPosts();

  return {
    title: `Articles - Page ${currentPage}`,
    description: `Explore articles on NextBlog. Browse ${
      posts.length
    } interesting posts, currently viewing page ${currentPage}.`,
    openGraph: {
      title: `NextBlog Articles - Page ${currentPage}`,
      description:
        "Discover interesting stories and articles on NextBlog.",
      type: "website",
    },
    alternates: {
      canonical: `/posts?page=${currentPage}`,
    },
  };
}

export default async function PostsPage({ searchParams }: Props) {
  const { page } = await searchParams;

  const posts = await getPosts();

  const totalPages = Math.ceil(
    posts.length / POSTS_PER_PAGE
  );

  const currentPage = Math.min(
    totalPages,
    Math.max(1, Number(page) || 1)
  );

  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;

  const currentPosts = posts.slice(
    startIndex,
    startIndex + POSTS_PER_PAGE
  );

  return (
    <div className="container content-page">
      <span className="eyebrow">OUR BLOG</span>

      <h1>Explore Articles</h1>

      <p className="page-description">
        Discover interesting stories, ideas, and inspiration.
      </p>

      <div className="posts-grid">
        {currentPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>

      <div className="pagination">
        {currentPage > 1 && (
          <Link href={`/posts?page=${currentPage - 1}`}>
            ← Previous
          </Link>
        )}

        <span>
          Page {currentPage} of {totalPages}
        </span>

        {currentPage < totalPages && (
          <Link href={`/posts?page=${currentPage + 1}`}>
            Next →
          </Link>
        )}
      </div>
    </div>
  );
}
