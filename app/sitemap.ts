import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const siteUrl =
        process.env.SITE_URL ||
        "http://localhost:3000";

    const posts = await getPosts();

    const staticPages: MetadataRoute.Sitemap = [
        {
            url: siteUrl,
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${siteUrl}/about`,
            changeFrequency: "monthly",
            priority: 0.7,
        },
    ];

    const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
        url: `${siteUrl}/posts/${post.id}`,
        changeFrequency: "weekly",
        priority: 0.8,
    }));

    return [...staticPages, ...postPages];
}