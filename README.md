<p align="center">
    <a href="https://bohdanchik.com">
        <img src=".github/assets/hero.png" alt="bohdanchik.com" width="860">
    </a>
</p>

# bohdanchik.com

My personal site. I've been writing software for about seven years, mostly backends: payments, real-time stuff, scrapers, bots and a fair amount of automation. This is the place where all of that is listed in one page instead of scattered across LinkedIn and GitHub.

I wanted it to feel like an old terminal that's slightly broken, so most of the work went into small details nobody asked for.

## What's in there

The portrait at the top is plain text, about ninety columns of ASCII rendered into the DOM. It scans in as you scroll, glitches now and then and reacts to the cursor.

Headings decode themselves when they come into view. Characters fall in, flash, settle, and every couple of seconds the big name at the top breaks for a moment.

The skills list has a search box that tries hard to understand you. It handles typos, Ukrainian and Russian names for things, and text typed with the wrong keyboard layout, so `вщслук` still finds Docker. Sorting and filtering animate with a small scan line passing over the cards.

The contact form sends straight to my Telegram. It sits behind Cloudflare Turnstile, lets one message through per visitor every three hours, and none of the keys ever reach the browser.

## How it's built

Next.js with the App Router, React 19 and TypeScript. Every page is prerendered, so the only thing running on the server is the contact endpoint.

There is no component library and no Tailwind. The UI is a small kit of my own in `src/ui`, and that's the only place styles live. Sections just put the pieces together.

Text lives in typed catalogs. English is the default at `/`, Ukrainian lives at `/uk`, and the little drum in the header rolls between them.

It ships as a single Docker image. A push to `main` checks everything, builds the image on GitHub and sends it to my server over SSH.

## Layout

```
src/
├── app/         routes and the contact endpoint
├── ui/          the component kit with its styles
├── sections/    page sections
├── features/    skills search, contact form
├── server/      server-only code: Telegram, Turnstile, rate limit
├── i18n/        en and uk text
├── seo/         metadata and structured data
└── tests/
```

## Contact

The quickest way is [Telegram](https://t.me/AA_bhd). Email works too: contact@bohdanchik.com.
