# Review: Public website (before login) vs. V2 design

Design source: `Bully Pedex - 1 Public Website Before Login - Part 1 of 2.pdf` (24 pages) and `Part 2 of 2.pdf` (52 pages).
Compared against the running app, signed out, at 1440px (plus 1024px / 768px for the responsive Events screens).

Status key: **matches** · **different** · **missing** · **prototype** (a Figma stand-in card, not a real screen design — see "Questions" at the end).

"Fixed" in the last column means the code was changed. "Kept" means the app was left as it is on purpose — the reason is under "Decisions" at the end.

## Found while reviewing (not a design difference)

- **`public/figma/` was missing from disk and was never committed.** 20 image files referenced by the code returned 404; pages only looked fine locally because of the Next image cache. Restored: 6 marketplace listing photos (cropped from the design PDF) and 13 files copied back from the Next image cache at the largest size it held (some are small: `kingston-head/run/side` and `success-check` are 128px, `category-puppy` 96px). **Still missing, used only by signed-in screens:** `database/mating-dogs.webp`, `marketplace/kingston-shirt.webp`, `marketplace/frenchie-rug.webp`. Replace all of these with the original exports when available.

## Build fixes (needed to get `next build` passing)

- `src/components/core/footer.tsx` — the footer subscribe box reads `usePathname()`; it now sits inside `<Suspense>`. Without it every `[id]` route failed to prerender.
- `src/components/registry/sign-in-gate.tsx` — same reason; the gate now renders behind `<Suspense>`.
- `src/components/admin/registry/settings.tsx` — `ArrowUpToLineIcon` was used but not imported (admin file, outside this review).

## Part 1 of 2

| PDF p. | Screen | Route | Status | What is different | Action |
| --- | --- | --- | --- | --- | --- |
| 2 | Homepage 1/4 (hero, benefits) | `/` | different | Hero certificate: design shows the "Tri State Line Deebo of RSB" certificate, app shows the "Pablo Escobar" one (`cert1.webp`). Everything else matches. | Fixed — `public/cert-deebo.webp`, cropped from the design PDF |
| 3 | Homepage 2/4 (difference, steps) | `/` | matches | — | — |
| 4 | Homepage 3/4 (packages, breeds) | `/` | matches | — | — |
| 5 | Homepage 4/4 (app promo, FAQ, CTA, footer) | `/` | different | FAQ teaser questions: design "How does it work? / Which package fits? / What do I receive?"; app showed "How does it work? / What is the Mating Simulator? / Do both dogs need to be registered?". | Fixed |
| 6 | Frame 2147243739 | — | n/a | Empty white frame in the design. | — |
| 7 | Frame 2147243732 | — | n/a | Empty white frame in the design. | — |
| 8 | About us | `/about` | different | Same certificate image difference as the homepage. "Official Paperwork" icon is a plain document in the design, app used a document-with-check. | Fixed |
| 9 | select package | `/registry` | matches | — | — |
| 10 | sign in (gate over packages) | `/registry` → Register Now | matches | — | — |
| 11 | faq | `/faq` | different | Design lists 6 questions; app listed 8, and did not have "Which package fits my dog?" or "What do I receive after approval?". | Fixed (6 questions, design order) |
| 12 | CONTACT US | `/contact` | different | Contact rows: design "Support email · to be confirmed" / "Support phone · to be confirmed", app showed an invented email and phone number. Send button is dark navy in the design, brand purple in the app. Intro paragraph differs (see Questions). | Rows and button fixed; paragraph kept |
| 13 | Database — Public Browse | `/database` | matches | Count reads "125 Dogs Found" in the design, "15 Dogs Found" in the app (the app counts its real mock records). | Left as is |
| 14 | Database — Public Sign-in Gate | `/database` → View Pedigree | different | Design: back link "Back to Database", text "Create a free account to view full pedigrees or use the simulator." App: "Back to database", "You need a free account to Browse" / "…to use the Mating Simulator". | Fixed |
| 15 | Marketplace — Public Browse | `/marketplace?browse=all` | different | Cards: design has the photo on top with name, breed, meta, price and View Details below; app had a narrow photo on the left with a type badge. Design shows 6 demo listings and an "End of demo listings" label; app shows 12 with "Load more". Listing photos were broken (missing files). | Fixed — signed-out browse shows the 6 demo listings; signed-in members still see all 12 |
| 16 | Marketplace — Public Landing | `/marketplace` | matches | — | — |
| 17 | Marketplace — Landing Sign-in Gate | `/marketplace` → Create Listing | different | Design text "Create a free account to create a listing."; app "You need a free account to Browse". | Fixed |
| 18 | Events — Discovery | `/events` | matches | Design header on this screen uses "Home / Bully Registry" labels and an outlined "Sign In" button (see Questions). | — |
| 19 | Event Details | `/events/[id]` | matches | — | — |
| 20 | Events — Share Event | `/events/[id]/share` | matches | — | — |
| 21 | Events — Promotion Request Account Gate | `/events` → Request Event Promotion | matches | — | — |
| 22 | Resources & Guides — Public | `/resources` | different | Design: filters are a plain list (no card, no counts), no category badge on the photos, no list-view toggle, an "End of sample resources" label at the end. App has a bordered filter card with counts, badges, a list toggle and "Load more". | Fixed — plain filter list, no counts, no badges, pill sort. List-view toggle kept |
| 23 | Resources Details | `/resources/[id]` | matches | — | — |
| 24 | Events — Promotion Guidelines | `/events/guidelines` | matches | — | — |

## Part 2 of 2

| PDF p. | Screen | Route | Status | What is different | Action |
| --- | --- | --- | --- | --- | --- |
| 3–4 | Events — Discovery (1024 / 768) | `/events` | different | The responsive frames use a different, simpler header and footer ("Design preview"), different copy and different filters (Workshop / Training / Education, Location) than the 1440 screen. | Kept |
| 5–6 | Events — Marketing Detail (1024 / 768) | `/events/[id]` | different | Same: copy differs from the 1440 screen ("Save Event", "Explore breeds", "TBA" …). | Kept |
| 7–8 | Events — Promotion Guidelines (1024 / 768) | `/events/guidelines` | different | Same: "Promoted, Not Hosted" banner and card titles differ from the 1440 screen. | Kept |
| 9–10 | Events — Promotion Account Required (1024 / 768) | `/events/request` | different | Design shows a full page ("Request Event Promotion / Sign in as an Organizer"); the app shows the 1440 dialog gate at every width. | Kept |
| 11–12 | Events — Share Preview (1024 / 768) | `/events/[id]/share` | different | Design shows a reduced dialog (no social icons, "Close" button); the app shows the 1440 dialog at every width. | Kept |
| 13–18 | Public listing detail ×6 | `/marketplace/[id]` | different | Design: simple page — "ILLUSTRATIVE LISTING · DESIGN PREVIEW", one photo, name, subtitle, city, price, meta, short note, and three full-width buttons (Send inquiry / Add to favorites / Report this listing). App showed the full signed-in detail (gallery, health report, seller card) to signed-out visitors. | Fixed — signed-out visitors now get the public layout |
| 19–21 | Marketplace — Puppies / Adult Dogs / Stud Services | `/marketplace?browse=…` | different | Same card and end-label differences as p.15. Counts in the design are 4 / 1 / 1. | Fixed — counts are now 4 / 1 / 1 |
| 22–27 | Account required ×6 | listing → any action | different | Design: back link "Back to listing", text "Create a free account to contact sellers or save listings." App: "Back to Marketplace", "You need a free account to Browse". The purple "Preview sign-in and return to this listing" button is a prototype shortcut and was not built. | Fixed (text and back link) |
| 28 | S06 — App availability | Download App | prototype | App shows a dialog with store badges and a QR code. Design says store URLs "have not been supplied". | Kept |
| 29 | S06 — Testimonials empty state | `/testimonials` | different | Design: "Community stories — No approved customer testimonials have been provided." App shows five invented testimonials with names. | Fixed — the page shows the empty state until a testimonial is marked `approved` in `src/lib/mock/site.ts` |
| 30–31 | S06 — Newsletter subscription / confirmation | footer form | prototype | App validates the email and shows a toast. | Kept |
| 32 | S06 — Resource sharing | `/resources/[id]` → Share | prototype | App copies the page link and shows a toast. | Kept |
| 33 | S06 — Contact confirmation | `/contact` → Send | prototype | App shows a toast and clears the form. | Kept |
| 34–39 | S06 — FAQ answers ×6 | `/faq` | different | These carry the answer text for each question. Two were missing in the app (added). The other four answers differ from the app's wording, and the design's wording mentions "prototype" / "sample". | Two added; the other four kept |
| 40 | S06 — Resources no results | `/resources` | matches | App has an empty state with a clear-filters button. Wording differs ("No resources found" vs "No matching resources"). | Title fixed |
| 41–46 | S06 — Resume listing after sample sign-in ×6 | — | prototype | Simulated sign-in continuation. Not built. | Kept |
| 47–49 | S06 — Search options / no results / result — Marketplace | `/marketplace?browse=all` | prototype | App has a real search box and an empty state. | — |
| 50–52 | S06 — Search options / no results / result — Database | `/database` | prototype | App has a real search box and an empty state. | — |

## Summary

- 73 screen pages reviewed (2 are empty frames).
- At review time: Matches 13 · Different 43 · Prototype stand-ins 15 · Missing 0.
- After the changes: every 1440px screen difference is fixed except the items listed under "Decisions".
- `next build` passes.

## Decisions (where the design does not decide, or contradicts itself)

These were open questions. They were settled as follows; each is a one-line change if a different answer is wanted.

1. **Header.** Kept the app's single header ("Homepage / About Us / Register A Dog / Database / Marketplace / Events / Resources", text "Sign in"). The design uses three variants on different screens; one consistent header is the only coherent reading.
2. **Footer subscribe box.** Kept page by page as the design shows it (home, about, registry, database).
3. **Marketplace listings.** Signed-out browse shows the design's 6 demo listings. The other 6 stay in the data because seller profiles and signed-in flows use them.
4. **Certificate.** The Deebo certificate was recovered from the design PDF. Swap in the original export for full sharpness.
5. **Contact intro paragraph.** Kept the app's dog-registry wording. The design's "navigate the property market" is leftover template text.
6. **Testimonials.** The page shows the design's empty state. The five sample testimonials are still in the mock data but flagged `approved: false`, so invented names and quotes are not presented as real customers.
7. **FAQ answers.** Kept the app's wording for the four existing answers; the S06 wording talks about "prototype" and "sample", which should not ship.
8. **1024px / 768px Events frames.** Kept the responsive reflow of the 1440 design. Those frames use different copy, filters, header and footer and read as an earlier draft.
9. **S06 "interactive preview" cards.** Not built as screens. They are Figma prototype stand-ins; the app already has the real behaviour (download dialog, newsletter toast, share link, contact confirmation, search).
10. **Resources page.** Filter counts, photo badges and the filter card were removed to match the design. The grid/list toggle was kept because it is a working feature.
11. **Public listing detail.** "Illustrative listing · Design preview" and the sample note are kept as designed while the data is demo data. Remove them when real listings go live.

## Client review of the homepage (Dec 29, 2026)

Changes made on the client's feedback; where they differ from the V2 design, the feedback wins.

- **Header** — logo 25% larger in the same header height (less white space); header background is now solid white.
- **Headline** — "Register Your Dog / Preserve Their Legacy", no periods, Plus Jakarta Sans extra bold. The stencil display font was removed from the whole site.
- **Description** — "Register your dog and receive official registration paperwork and a professionally prepared digital pedigree at no additional cost."
- **Buttons** — "Register a Dog" (solid) and "Explore Dog Database" (outlined), same width, no icons.
- **App section** — "Download the Bully Pedex App", centred on phones, both badges the same size. Each badge links to its store only when `APP_LIVE` in `src/lib/mock/site.ts` marks the listing as published; both store links return 404 today, so the badges say "coming soon".
- **Certificate** — heading "Your Dog. Your Bloodline. Your Legacy." with the free-pedigree line above it; the certificate opens enlarged.
- **Order** — hero, packages, Why Choose Bully Pedex (new, six benefits), breeds, then steps, benefits, difference, app promo (not listed in the review, kept lower), testimonials, FAQ, closing statement, customer support (new).
- **Testimonials** — the homepage section shows approved testimonials only, so it stays hidden until one is approved.

Open: the header overlapping the headline could not be reproduced at 360–390 px; a screenshot or the device model is needed if it still happens.
