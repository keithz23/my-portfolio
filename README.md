<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/saigon-night.png">
    <img src="./public/saigon-day.png" width="216" height="144" alt="The Saigon skyline in pixel art, reflected in the river">
  </picture>
</p>

<h1 align="center">Living Saigon</h1>

<p align="center">
  A minimalist Next.js portfolio template with interactive case studies<br>
  and a little piece of Saigon that lights up after dark.
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#take-a-tour">Take a tour</a> ·
  <a href="#make-it-yours">Make it yours</a> ·
  <a href="#under-the-hood">Under the hood</a>
</p>

I’m [Keith Vuong](https://github.com/keithz23), a full-stack developer in Ho Chi Minh City. I wanted a recruiter to find my work and email on one page, and an engineer to be able to follow a single post into three followers’ feeds.

The skyline above is my city in **144 × 96 pixels**. Once the site is running, tap the river to give the ferry a little speed boost.

## Quick start

You’ll need Git, Node.js 20.9 or newer, and npm. The project demos run in your browser without API keys, a database or a payment account.

```bash
git clone https://github.com/keithz23/my-portfolio.git
cd my-portfolio
git switch feat/portfolio-redesign
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Skip `git switch` once the redesign is on `main`.

## Take a tour

On [Projects](http://localhost:3000/work), choose **View flow → Run demo**. Pause the animation, select a node to inspect it, or replay the sequence.

| Project | Question | Try it locally |
| --- | --- | --- |
| **Bluesky Social** | How does one post reach three feeds? | Follow the Redis fan-out, then [trace a request through AWS](http://localhost:3000/work/bluesky-social/architecture). |
| **EcomGrove** | What happens if the shopper closes the tab after paying? | Switch between Stripe and SePay, then [trace the webhook to the order](http://localhost:3000/work/ecomgrove/architecture). |

Click a screenshot to enlarge it. Open **Case study** for the problem, decision and result, or **Technical details** for the stack.

Press <kbd>⌘ K</kbd> or <kbd>Ctrl K</kbd> to search for a project, copy the email address or switch themes. Use the arrow keys to move, <kbd>Enter</kbd> to select and <kbd>Esc</kbd> to close.

<details>
  <summary><strong>Where are the Easter eggs?</strong></summary>

  In light mode, tap the sky to launch a paper plane. Switch to dark mode and try again for a shooting star.

  Scroll to the footer. The cat stretches when you wake it, and the corgi starts a game of fetch. After dark, tap either pet to bring out the fireflies.

</details>

## Make it yours

Start with [`app/profile.ts`](./app/profile.ts). Set your name, role, location, email and social links. Set `openToWork` to `false` to hide the availability label in both the profile and contact dialog.

| Change | Where to edit |
| --- | --- |
| Typed name and introduction | [Greeting](./app/components/greeting.tsx) and [intro](./app/components/interactive.tsx). Give each character in `name`, including punctuation, a timestamp in `beats`. |
| Sidebar and portrait | [Navbar](./app/components/navbar.tsx) contains the role label and the path to [the portrait](./public/keith-vuong.webp). |
| Experience, skills and education | Edit the summary and full work history in [the about sections](./app/components/section/about.tsx). |
| Featured projects and screenshots | [Project data](./app/work/projects.ts) and [project images](./public/projects). Update the image descriptions and source links too. |
| Smaller projects | Add entries to `otherProjects` in [the projects section](./app/components/section/project.tsx). These appear on `/work`. |
| Colors and typography | [Global styles](./app/globals.css) define the light and dark palettes. [Navbar](./app/components/navbar.tsx) lists the four accent choices. |
| Branding and link previews | Replace the [logo](./public/logo.png) and [favicon](./app/favicon.ico). Edit the [site metadata](./app/layout.tsx) and [social preview](./app/opengraph-image.tsx). |

### Feature a project

1. Copy an entry in [`featuredProjects`](./app/work/projects.ts). Give it a unique `slug`, a screenshot and a one-sentence summary of the engineering question.
2. Write `study.problem`, `study.solution` and `study.result`. Name one trade-off you made and describe what changed for the user.
3. Check `/work/<slug>` and `/work/<slug>/architecture`. The project card, case study and command menu all read from the same entry.

The built-in diagrams are specific to `feed.pipeline` and `commerce.flow`. For a different system, adapt both the [flow player](./app/components/project-media.tsx) and the [architecture diagram](./app/work/%5Bslug%5D/architecture/architecture.tsx).

## Under the hood

The site uses **Next.js 16** with the App Router, **React 19**, **TypeScript** and **Tailwind CSS 4**. The [case study layout](./app/work/%5Bslug%5D/layout.tsx) generates routes from the featured project list at build time.

The [skyline](./app/components/saigon-scene.ts) and [footer pets](./app/components/pet-scene.ts) are drawn on HTML canvas. The [city animation](./app/components/living-saigon.tsx) runs at about 12 frames per second at rest. Both scenes pause offscreen and use still poses when visitors prefer reduced motion.

## Before publishing

- Search `app/` for `Keith`, `Vuong`, `Ho Chi Minh` and `Saigon`. Page titles, the greeting and the skyline caption have their own copy.
- Check your contact links and share preview. Try the project flows on a phone and navigate the command menu with a keyboard.
- Stop the dev server, run the checks below and review the production build at [localhost:3000](http://localhost:3000).

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

Deploy from the branch containing your changes with the Next.js preset on Vercel, or run `npm run build` followed by `npm start` on a Node.js host.

---

If this template gave you an idea for your own portfolio, a star is always welcome. I’d especially love to see how you’d draw your city in 144 × 96 pixels.
