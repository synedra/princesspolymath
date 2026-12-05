# Princess Polymath: WordPress → Fuwari migration

## How to apply

1. In your repo, delete the Fuwari demo posts: everything inside `src/content/posts/`.
2. Unzip this archive at the root of your repo. It adds or replaces:
   - `src/content/posts/` — all 193 posts as Markdown (2004 to 2026)
   - `src/content/spec/about.md` — About page: your homepage bio plus your Project Portfolio
   - `src/config.ts` — title, subtitle, purple theme (hue 285), avatar, GitHub and LinkedIn links
   - `astro.config.mjs` — `site` set to https://princesspolymath.tech/
   - `src/assets/images/avatar.png` — the crown-and-d20 avatar
   - `public/_redirects` — Netlify redirects from every old WordPress URL
3. Run `pnpm dev` and look around, then commit and push.

If you already edited `src/config.ts`, compare before overwriting.

## What was converted

- Every published post kept its title, date, slug, category and tags.
- Old URLs like `/quick-docker-getting-started/` redirect (301) to `/posts/quick-docker-getting-started/`.
- `/1221-2/` is now `/posts/building-a-modern-task-manager/` (redirected).
- Links between your own posts point at the new URLs.
- `$` signs in prose are escaped so Fuwari doesn't render them as math.
- The production build was tested: 193 post pages, no errors.

## Repairs to old content

71 older posts had lost their line breaks in an earlier import: each newline had become a
stray "n" ("nI've", "productsnas", "creatednit", and code like `boot2docker initnVirtual`).
These were restored as real line breaks, including inside code samples. Every change is listed
in `newline-repairs.json` (⏎ marks a restored line break).

Also fixed by hand:
- The four-step list at the top of the Workday OAuth post (the words had run together).
- Three links whose link text had been replaced by a whole paragraph
  (the Twilio/Django post, "Happy Developers", "Sekrit Stuff").

## Still to do

**Images on your WordPress server.** These work only while the old site is live. Download them from
Hostinger's File Manager (`public_html/wp-content/uploads/...`) so they can be moved into the repo:

- 2015/07/tellingstory.jpg (cover, "Telling Your Story")
- 2025/08/cropped-Programming-Languages-and-Frameworks.png (cover, "Becoming a Polyglot" 2022)
- 2025/10/zohotasks.jpg (cover, "Building a Modern Task Manager")
- 2025/10/image-1024x584.png (in "Building a Modern Task Manager")
- 2025/10/irresistble-e1761624666598.jpg (in "Irresistible APIs Book" 2025)

Most images in older posts point at perlgoddess.com, domestigirl.com and flickr; many of those
sites no longer exist, so those images were already broken on WordPress.

**Duplicates you may want to prune** (set `draft: true` or delete):
- "Irresistible APIs Book": `irresistible-apis` (2025) and `irresistible-apis-book` (2016)
- "Becoming a Polyglot": `becoming-a-polyglot` (2016) and `what-is-a-blockchain-dao-and-should-you-join-one` (2022)

**Not migrated:** the "Best Posts" and "Posts" pages (empty), the NewResume.pdf page, and the old
About page (it was starter-template filler, saved in `wordpress-pages/about.md` for reference).
The license footer is turned off in `src/config.ts`; turn it on if you want one.
