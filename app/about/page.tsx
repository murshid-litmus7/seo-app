
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn more about NextBlog, our mission, and our passion for sharing stories.",
};

const AboutPage = () => {
  return (
    <div className="container content-page">
      <span className="eyebrow">ABOUT NEXTBLOG</span>

      <h1>We believe every story matters.</h1>

      <p>
        NextBlog is a simple platform built to make
        discovering and exploring content enjoyable.
        We believe that knowledge grows when ideas
        are shared.
      </p>

      <h2>Our Mission</h2>

      <p>
        Our mission is to create a space where people
        can explore ideas, discover interesting topics,
        and enjoy reading quality content.
      </p>

      <h2>Our Vision</h2>

      <p>
        We envision a world where information is
        accessible, creativity is encouraged, and
        curiosity never stops.
      </p>
    </div>
  );
}

export default AboutPage;
