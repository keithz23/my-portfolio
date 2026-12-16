import { ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { profile } from "../profile";
import { ThemeToggle } from "./navbar";
import FooterPets from "./footer-pets";

export default function Footer() {
  return (
    <FooterPets>
      <p>© {new Date().getUTCFullYear()} {profile.name}</p>
      <ThemeToggle />
      <a className="text-link" href="#top" aria-label="Back to top">
        <span>Back to top</span> <ArrowUp size={15} aria-hidden="true" />
      </a>
    </FooterPets>
  );
}
