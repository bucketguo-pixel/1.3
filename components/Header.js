import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/career", label: "Career" },
  { href: "/lifestyle", label: "Lifestyle" },
  { href: "/charity", label: "Charity" },
  { href: "/contact", label: "Contact" }
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="shell nav-wrap">
        <Link href="/" className="brand">
          Ella Windsor
        </Link>

        <nav className="nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
