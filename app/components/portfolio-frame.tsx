import type { ReactNode } from "react";
import Navbar from "./navbar";
import Footer from "./footer";

export default function PortfolioFrame({ children }: { children: ReactNode }) {
  return (
    <div className="portfolio-shell" id="top">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
