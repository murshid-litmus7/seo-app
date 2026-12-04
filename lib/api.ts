
import { cache } from "react";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export const getPosts = cache(async (): Promise<Post[]> => {
  const response = await fetch(`${BASE_URL}/posts`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  return response.json();
});

export const getPost = cache(async (id: string): Promise<Post | null> => {
  const response = await fetch(`${BASE_URL}/posts/${id}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    return null;
  }

  const post: Post = await response.json();

  return post.id ? post : null;
});
