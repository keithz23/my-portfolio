import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import CopyEmail from "./copy-email";
import Greeting from "./greeting";
import LivingSaigon from "./living-saigon";
import { AccentPicker, Identity } from "./navbar";
import { ContactButton } from "./section/contact";

export default function ProfileIntro() {
  return (
    <header className="profile-intro" id="home">
      <div className="profile-copy">
        <Greeting />
        <p>I’m a <strong>full-stack developer</strong> in Ho Chi Minh City. I build web and mobile apps with React, React Native and NestJS.</p>
        <div className="profile-actions">
          <CopyEmail primary />
          <ContactButton>Get in touch <ArrowUpRightIcon size={15} aria-hidden="true" /></ContactButton>
        </div>
      </div>
      <LivingSaigon />
      <div className="mobile-profile"><Identity /><AccentPicker /></div>
    </header>
  );
}
