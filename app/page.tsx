
import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <span className="eyebrow">WELCOME TO SEO APP</span>

        <h1>
          Ideas worth sharing.
          <br />
          Stories worth reading.
        </h1>

        <p>
          Discover interesting articles, explore new ideas,
          and find inspiration through stories from around
          the world.
        </p>

        <Link href="/posts" className="btn">
          Explore Posts →
        </Link>
      </section>
    </div>
  );
}
