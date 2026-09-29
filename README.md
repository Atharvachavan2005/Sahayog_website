# Sahayog Co-operative Credit Society Ltd. — Website

The official website for Sahayog Co-operative Credit Society Ltd., Mumbai. It has five pages: Home, About Us, Deposits, Loans, and Branches & Contact. It also has a help chat assistant and deposit and EMI calculators.

The whole site is bilingual. English is at `/` and Marathi (मराठी) is at `/mr/`. The **EN / मराठी** switch in the header keeps you on the same page.

## Tech stack

| Tool | Purpose |
| --- | --- |
| [Next.js 16](https://nextjs.org) (App Router, TypeScript) | Framework. Builds to static HTML |
| [Tailwind CSS v4](https://tailwindcss.com) | Styling and design tokens (`src/app/globals.css`) |
| [Motion](https://motion.dev) | Scroll reveals, headline and page animations |
| [Lenis](https://lenis.darkroom.engineering) | Smooth scrolling |
| [Radix UI](https://www.radix-ui.com) | Accessible select, slider, accordion and dialog |
| [Phosphor Icons](https://phosphoricons.com) | Icons |
| Anek Devanagari + Tiro Devanagari Marathi | Marathi typefaces, loaded through `next/font` |

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build for hosting

```bash
npm run build      # writes the finished site to /out
```

The `out/` folder is plain HTML, CSS and JS. You can upload it to any web host: shared hosting, Netlify, Vercel, GitHub Pages or Cloudflare Pages.
Once the site has a domain, set `NEXT_PUBLIC_SITE_URL` (for example, `https://www.example.com`) before building, so that social-media link previews use the right address.

## Updating content

Every piece of text is written in both languages side by side, like this:

```ts
t("Gold Loan", "सोने तारण कर्ज")
```

Always update both halves together.

**All rates, branches, phone numbers and people are in one file: `src/data/site.ts`.**
Change a value there and it updates every page, in both languages, and the chat assistant.

| What to change | Where |
| --- | --- |
| Deposit rates, doorstep schemes | `deposits`, `doorstep` in `src/data/site.ts` |
| Calculator presets | `calcPresets` in `src/data/site.ts` |
| Loans, loan rules, KYC documents | `loans`, `loanRules`, `kyc` |
| Branch addresses and phones | `branches` |
| Board, staff, auditors, bankers | `board`, `staff`, `auditors`, `bankers` |
| Annual-report figures | `stats` |
| Headline rates in the hero and the red ticker | `src/components/sections/HomeHero.tsx`, `RateTicker.tsx` |
| Senior-citizen comparison table | `src/components/sections/SeniorBand.tsx` |
| Page text (headings, paragraphs) | The page's file in `src/views/` (the `COPY` block at the top) |
| Menu, buttons, calculator and form labels | `src/i18n/ui.ts` |
| Chat assistant answers (English and Marathi) | `src/components/chat/engine.ts` |

Photos are in `public/img/` (`board/`, `agm/`, `photos/`). The Marathi wordmark "सहयोग" (`wordmark-red.png`, `wordmark-white.png`) and the logo come from the annual report.

## About the chat assistant

The assistant is rule-based on purpose. It answers only from the society's own data and never makes up rates, timings or policies. It replies in the page's language and understands questions typed in English or Marathi. For anything it doesn't know, such as branch timings, insurance or lockers, it says so and gives the Head Office phone number.

## Sources

- Rates: the society's current rate cards.
- Figures, board, staff, auditors, bankers and branch addresses: the *41st Annual Report 2025–26*.
- Stock photography: [Unsplash](https://unsplash.com) (free for commercial use). Board and AGM photos come from the annual report.

## Notes

- `scripts/flatten-prefetch.mjs` runs after every build. It fixes the file names of Next.js prefetch files in the static export, so page-to-page navigation stays instant and gives no 404s.
