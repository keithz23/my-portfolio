import { ArrowDown, ArrowUpRight, EnvelopeSimple, MapPin } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { profile } from "../profile";

export default function ProfileIntro() {
  return (
    <header className="profile-intro" id="home">
      <div className="profile-copy">
        <h1><span>{profile.name}</span></h1>
        <p className="profile-role">{profile.role}</p>
        <p className="profile-description">
          I build React and React Native apps backed by NestJS and AWS.
        </p>
        <p className="profile-location">
          <MapPin size={16} aria-hidden="true" /> {profile.location}
        </p>
        <div className="profile-actions">
          <a className="button-primary" href={`mailto:${profile.email}`}>
            <EnvelopeSimple size={18} aria-hidden="true" /> Email me
          </a>
          <Link className="text-link" href="#projects">
            View projects <ArrowDown size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="profile-identity">
        <div className="profile-avatar">
          <Image
            src="/keith-vuong.webp"
            alt={profile.name}
            width={552}
            height={552}
            loading="eager"
            unoptimized
          />
        </div>
        <div className="profile-links">
          <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
