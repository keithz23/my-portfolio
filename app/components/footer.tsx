import { ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { profile } from "../profile";

export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <p>© {new Date().getUTCFullYear()} {profile.name}</p>
      <a className="text-link" href="#top">
        Back to top <ArrowUp size={15} aria-hidden="true" />
      </a>
    </footer>
  );
}
