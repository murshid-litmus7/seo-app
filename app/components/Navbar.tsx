
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link href="/" className="logo">
          SEO App
        </Link>

        <div className="nav-links">
          <Link href="/">Home</Link>
          <Link href="/posts">Posts</Link>
          <Link href="/about">About</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
