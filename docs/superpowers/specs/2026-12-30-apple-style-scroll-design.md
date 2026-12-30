# Apple-style scroll redesign

Status: built, refined with Deejay through a prototype

## Intent

AI has raised the standard of websites, and Deejay wants the portfolio to keep up. He asked for
Apple's "simplicity + elegant" and "a bit of immersion as you scroll".

## Goals

- A few well-made scroll moments, on an otherwise calm page.
- Large type, generous space, one accent colour.
- A shorter page in which the strongest work stands out.

## Non-goals

- No 3D/WebGL, CMS, new routes, or framework change.
- No invented content: no new claims, metrics or client quotes.

## Anti-goals

- Generic AI styling: gradient blobs, glowing cards, everything fading in.
- Scroll hijacking. Native scrolling always stays in control.

## Constraints

- Next.js 16 static export, React 19, MUI 7. Keep all three.
- Browser support as listed in `package.json` (Safari 15.4+), so CSS scroll-driven animation cannot
  be relied on alone.
- Animate `transform` and `opacity` only.
- With `prefers-reduced-motion`, show all content static and unpinned.
- Content must be readable if an animation never runs.

## Approaches

| Approach | Trade-off |
| --- | --- |
| A. Polish the current layout | Quickest, but still reads as a template |
| **B. Apple-style scroll story (chosen)** | More work; needs well-prepared screenshots |
| C. Immersive 3D | Most dramatic; heavy on phones and less simple |

Deejay asked for scroll immersion like Apple's, which is B. "A bit" means only three scroll-linked
moments, marked * below.

## Page (as built)

1. **Hero*** (`#MainPage`): the original dark hero with typing animation. The text fades and the
   portrait shrinks as you scroll. Dark in both modes.
2. **Statement*** (`#About`): one sentence whose words brighten with scroll, then three stats that
   count up once.
3. **Featured work*** (`#Projects`): Medirecords, Performativ, Clinic To Cloud and Adally. Each sticks
   while its screenshot scales into a browser frame.
4. **More work**: the other five projects, each with an image preview. Every project keeps My role
   and Team.
5. **Testimonials** (`#Testimonials`): seven short verbatim excerpts, starting with Ameer. Slides
   every five seconds, with previous, next and pause controls.
6. **Contact** (`#Footer`): dark, with a LinkedIn button and social icons.

On phones, featured work is unpinned.

## Look

- System font stack; no font download.
- Light and dark only, following the operating system unless the visitor uses the toggle.
- One menu at every size. The bottom navigation, scroll to top button and tech stack list are gone.

## Technical

- Add Motion (`motion`) as the only new runtime dependency.
- Shared scroll behaviour lives in small reusable components, not repeated in each section.
- Built on branch `feature/appleStyleScroll`.

## Done when

- Existing Playwright tests pass, updated only where behaviour intentionally changed (themes,
  headings, hero).
- New tests cover reduced motion, saved-theme migration, and My Role/Team on featured and compact
  projects.
- Type check, lint and production build pass.
- Screenshots reviewed at 390, 768 and 1440px, in light and dark, at several scroll positions.
- No horizontal overflow or layout shift from the animations.

## Left to the builder

Exact type sizes, spacing, animation distances and easing, and component boundaries.
