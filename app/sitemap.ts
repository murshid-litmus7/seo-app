import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/api";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const siteUrl =
        process.env.SITE_URL ||
        "https://seo-app-virid.vercel.app/";

    const posts = await getPosts();

    const staticPages: MetadataRoute.Sitemap = [
        {
            url: siteUrl,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${siteUrl}/about`,
            lastModified: new Date(),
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