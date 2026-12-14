# Once UI inspired restyle

The current design replaces the compact résumé direction with the spacious Magic Portfolio direction requested by the user. The implementation stays in the existing Next.js app; no template source or dependencies were imported.

Home has a large introduction, rounded top navigation, two featured projects, and a contact panel. Dedicated /about and /work routes retain the existing experience, education, skills, all five projects, engineering details, and source links. Project illustrations are architecture overviews using the supplied engineering facts, rather than invented product screenshots. The avatar uses Keith's initials. No blog or gallery content was invented.

The design uses Geist, neutral surfaces, sage accents, rounded frames, a shared content grid, light/dark themes, and quiet hover feedback. Responsive styles stack project diagrams and content on narrow screens. Keyboard focus, native links/disclosures, a skip link, and reduced-motion preferences are supported.

The user-selected reference takes precedence over the design skill's full-screen sections and random starter selection. Existing application structure and real contact destinations are preserved. The site has no new external runtime dependencies.

Validation: lint, TypeScript and whitespace checks passed; production build passed and generated Home, About, Work and metadata routes. The existing missing metadataBase warning remains. Full skill consistency/performance audits and real-device tests have not been completed.

Visual verification completed against production preview screenshots: Home at 1440px in light mode, Home at 390px in dark mode, and About at 1024px. Captures use tall viewports for whole-page inspection; they are not a substitute for physical phone testing. The first development screenshot had stale CSS after concurrent build/dev output; the development server was stopped and a fresh production build was served before reviewing final captures. Final screenshots are /tmp/keith-once-desktop.png, /tmp/keith-once-phone.png, and /tmp/keith-once-about.png.

## Reference alignment correction

After the user's feedback, the actual live Magic Portfolio demo was captured and visually inspected (/tmp/once-reference.png). The previous left-aligned sage direction differed materially from that demo. The revised Home matches the reference's centered hero, cyan atmosphere, featured-work badge, small avatar About pill, compact centered navigation, side timezone/clock, 944px content width, and 16:9 project covers. Light is now the default for new visitors; existing saved theme choices remain supported. The architecture diagrams were replaced with typographic project cover art. Real project screenshots remain unavailable; the Bluesky public-site capture did not complete and EcomGrove has no supplied demo URL. These covers are not presented as screenshots. Blog/gallery sections were omitted because no such user content is available.

Lint, TypeScript and production build passed again. The original metadataBase warning remains. This is a visual adaptation in the existing codebase, not an installation of the Once UI template or reuse of its artwork.
