import { ArrowUpRight, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { profile } from "../../profile";

export default function ContactSection() {
  return (
    <section id="contact" className="resume-section" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2>
      <address className="contact-links">
        <a className="text-link" href={`mailto:${profile.email}`}>
          <EnvelopeSimple size={18} aria-hidden="true" /> {profile.email}
        </a>
        <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </address>
    </section>
  );
}
