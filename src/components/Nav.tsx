// Nav.tsx: the top bar. Your name on the left, section links and résumé on the right.
import { profile } from "../data/content";
import "./Nav.css";

// The section links. Each href "#work" jumps to the element with id="work".
const links = [
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#work" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <a href="#nav" className="nav__name">
          {profile.name}
        </a>

        <nav className="nav__links" aria-label="Main">
          {/* .map() loops over the array and returns one <a> per link.
              "key" lets React track each item; it must be unique. */}
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
            <a href={profile.resumeUrl} className="nav__resume" download="Tanmay_Pendharkar_Resume.pdf">
            Resume ↓
          </a>
        </nav>
      </div>
    </header>
  );
}