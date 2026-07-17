# bestnewcarpcpfinancedeals.com

Static SEO satellite site — independent guide to Personal Contract Purchase (PCP) car finance in the UK.

## Structure

See `CLAUDE.md` in the parent `Satellites/` folder for the full architecture reference. In short:

- Edit files in `content/`, `components/`, `css/`, `js/`, `images/` only.
- Run `bash build.sh` after any change — it assembles `index.html`, `about/index.html`, `editorial-policy/index.html`, and `cookie-policy/index.html` from the header/footer/content pieces.
- Never hand-edit the built `index.html` files — they get overwritten on the next build.

## Deploying to Cloudflare Pages

1. Push this folder to a GitHub (or GitLab) repo.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**, and select the repo.
3. Framework preset: **None** (this is a plain static site, no build step).
4. Build command: leave blank. Build output directory: `/` (project root, since `index.html` lives at the top level).
5. Deploy. Cloudflare Pages serves `index.html` at the domain root, so all `/css/...`, `/images/...`, `/js/...` absolute paths in the built pages resolve correctly out of the box — no extra config needed.
6. Add `bestnewcarpcpfinancedeals.com` as a custom domain under the Pages project's **Custom domains** tab once you're ready to point it live. If the domain's DNS is already on Cloudflare, this is a one-click connect.

Alternatively, for a quick one-off deploy without Git, use Wrangler: `npx wrangler pages deploy .` from this folder.

## Design notes

- Distinct brand from the `besthirepurchasedeals.com` sister site: navy blue (`#14335C`) + copper/orange accent (`#D97A42`), Playfair Display + Inter, versus the HP site's green + gold, Fraunces + Inter.
- Section order deliberately differs from the HP site — "Best PCP deals" is the second content section (right after "What is PCP"), rather than being buried mid-page.
- This site is scoped to PCP only, mirroring the HP site's single-topic focus — no cross-mentions of hire purchase as a named product.

## Status

- The "Best PCP deals" section (`#compare`) features `car-finance.co.uk/pcp` in 2nd position (after MoneySuperMarket), followed by CarFinance247 and Carmoola, plus an independent-guides roundup (What Car?, Auto Express, Carwow). No affiliate/lender partnership is live yet — update the footer + editorial policy disclosure if/when one is added.
- No contact page and no eligibility-checker section exist on this site, matching the final structure of the HP sister site.
- All other CTAs (`href="#"` inside the page) are anchor links to on-page sections, not external forms.
