# City x Service page template (Bixeltek)

Drop `city-service/` into your Next.js app (Tailwind 3, framer-motion, lucide-react).
Also merge the `colors.bx` + `keyframes/animation` block from `tailwind.config.js` and import `theme.css` (CityServicePage already does).

```tsx
import CityServicePage from '@/mobile-app-development/CityServicePage'
import data from '@/mobile-app-development/data/hyderabad-mobile-app.data'
<CityServicePage data={data} template="consult-build" onBook={(src) => openBookingModal(src)}
  slots={{ 'slot:logos': <ClientLogoMarquee />, 'slot:techStack': <TechStack /> }} />
```
New city/service = new `*.data.ts` (typed by `data/types.ts`). New layout = new entry in `templates/registry.ts`.
`showPlaceholders` defaults to true outside production (yellow tags + proof HOLD banner).

## Sections you already own (NOT built; import into `slots`)
Header, Footer, BookingModal (wired via `onBook(source)`), client logo marquee (`slot:logos`), tech stack (`slot:techStack`), industries (`slot:industries`).

## Placeholders to replace (all `placeholder: true` in the data file)
- Trust stats: 30+ apps, 4.9/5 (homepage figure, verify for apps), 24h reply. Badge "Clutch" and "Source code handover".
- Entire proof section: case study (client, problem, build, 3x / -40% / 10 wks, quote, link) and 5 testimonials (names, roles, companies, metrics). Doc says HOLD until real mobile evidence.
- Hero phone and cards are decorative mock UI, not real app screens (doc wants real Bixeltek screens).
- Google Partner / GoodFirms badges come from your homepage; confirm they apply here.
- No office address, no experience-years figure (doc: figures conflict), no price/timeline claims.
## Assumptions
- Theme colours are inferred from your purple hero reference (tokens in `theme.css`); I could not read your live CSS. Font inherits your `font-sans`.
- Doc is Mobile App Development, not Meta Ads; the template is service-agnostic.
- Recheck Apple / Google Play / DPDP statements before launch (doc note).
