import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

export default function NotFound() {
  return (
    <main id="main-content" className="page-content not-found" tabIndex={-1}>
      <p className="entry-date">404</p>
      <h1>Page not found</h1>
      <Link href="/" className="button-primary">
        <ArrowLeft size={17} aria-hidden="true" /> Return home
      </Link>
    </main>
  );
}
