import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/projects", label: "Work" },
  { href: "/#learn", label: "Learn" },
  { href: "/#about", label: "About" },
  { href: "/articles", label: "Writing" },
];

export default function Nav() {
  const { pathname } = useRouter();
  return (
    <nav className="top" aria-label="Main">
      <Link className="home" href="/">
        <span className="face">
          <Image src="/avatar3.png" alt="" fill sizes="34px" style={{ objectFit: "cover", objectPosition: "50% 22%" }} />
        </span>
        <span>Pamudu Chandeepa</span>
      </Link>
      <div className="links">
        {links.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
            {label}
          </Link>
        ))}
        <ThemeToggle />
        <a className="pill go" href="#contact">
          Let’s talk
        </a>
      </div>
    </nav>
  );
}
