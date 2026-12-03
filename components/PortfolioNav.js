import { IconButton } from "@chakra-ui/react";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import headshot from "../public/assets/HeadshotPicture.png";

const sections = ["About", "Experience", "Projects", "Skills"];

function subscribeToHash(update) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}

function currentSection() {
  return window.location.hash || "#about";
}

export default function PortfolioNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef(null);
  const activeSection = useSyncExternalStore(
    subscribeToHash,
    currentSection,
    () => "#about",
  );

  function handleKeyDown(event) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      toggle.current?.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="site-header-brand">
        <Image
          className="headshot"
          src={headshot}
          alt="Portrait of Alexander Yee"
          sizes="(max-width: 47.99rem) 48px, 200px"
          fetchPriority="high"
        />
        <span className="mobile-name">Alexander Yee</span>
        <IconButton
          ref={toggle}
          className="menu-toggle"
          type="button"
          variant="outline"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-controls="portfolio-nav"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </IconButton>
      </div>
      <nav
        id="portfolio-nav"
        className="site-nav"
        aria-label="Portfolio"
        data-open={menuOpen}
      >
        {sections.map((section) => {
          const href = `#${section.toLowerCase()}`;
          return (
            <a
              key={section}
              href={href}
              aria-current={activeSection === href ? "location" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {section}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
