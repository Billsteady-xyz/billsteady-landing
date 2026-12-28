# BillSteady Landing

The public landing page for BillSteady — pay Nigerian bills (electricity,
airtime, data, cable, exam fees) from a Stellar wallet, in XLM or
USDC, non-custodially. Astro + Tailwind v4, deployed to Vercel.

**Live:** https://billsteady-landing.vercel.app

## Status

As of 2026-11-12, this reflects a pivot from the original "naira bill
planner, no crypto" product to a non-custodial Stellar/stablecoin bill-pay
app — see [CLAUDE.md](CLAUDE.md) for why and what carries over (the
non-custodial principle, the contracts repo's security model) versus what
doesn't (the daily-savings planning concept, the old planner UI).

**Today it is a testnet preview.** The app at
https://billsteady-web.vercel.app connects a wallet, signs in with SEP-10 and
makes real Stellar testnet payments, but the step that pays the biller is
simulated. No real money moves and no real bill is paid, and this site says so
on every page.

Pages: home (with FAQ), `/privacy`, `/terms` and a 404. The home page transfers
about 26KB, including the self-hosted font. No client JavaScript, backend,
forms, tracking or third-party files.

## Going live

`STAGE` in [`src/config.ts`](src/config.ts) switches the whole site between
"preview" and "live" copy. Flip it only when real bills are really being paid:

1. Replace `src/pages/privacy.astro` and `src/pages/terms.astro` (and the notice
   in `src/layouts/LegalLayout.astro`) with reviewed text, and remove their
   `assertPreviewStage` calls. A "live" build fails until you do.
2. Set `STAGE` to `"live"`, and check `APP_URL`, `BILLERS` and `WALLETS`.
3. Reread the FAQ (`src/components/Faq.astro`) and the "live" copy.
4. Edit `design/og-image.html`, which says "Testnet preview", and rebuild
   `public/og-image.png`: `npx playwright screenshot --channel=chrome --viewport-size=1200,630 "file://$PWD/design/og-image.html" public/og-image.png`

See [CLAUDE.md](CLAUDE.md) for the visual direction ("Sunrise Teal") and the
design-token system.

## Related repos

- [billsteady-web](https://github.com/Billsteady-xyz/billsteady-web) — the wallet-connect + pay-bill PWA
- [billsteady-backend](https://github.com/Billsteady-xyz/billsteady-backend) — Supabase backend (SEP-10 auth, bill verification, quotes, payment tracking)
- [billsteady-contracts](https://github.com/Billsteady-xyz/billsteady-contracts) — the `BillPaymentRouter` Soroban contract

## Development

```bash
pnpm install
pnpm dev        # start the dev server
pnpm typecheck  # astro check
pnpm build      # production build
pnpm preview    # preview the production build locally
```

Needs Node 22.12+. `@emnapi/runtime` is pinned only because `astro check` breaks
without it: `@astrojs/astro2tsx` 0.1.3 needs 1.x and pnpm otherwise gives it a 2.0 beta.

### Font

`src/assets/fonts/plus-jakarta-sans-subset.woff2` is Plus Jakarta Sans
([OFL](public/fonts/OFL.txt)), cut to weights 400-800 and the characters listed
in `unicode-range` in `src/styles/global.css`. To add a character, extend that
list, then rebuild from the
[variable TTF](https://github.com/google/fonts/tree/main/ofl/plusjakartasans):

```bash
uvx --from 'fonttools[woff]' fonttools varLib.instancer "PlusJakartaSans[wght].ttf" wght=400:800 -o pjs.ttf
uvx --from 'fonttools[woff]' pyftsubset pjs.ttf --flavor=woff2 \
  --unicodes="<the unicode-range list, comma-separated>" \
  --layout-features=kern,liga,calt,ccmp,locl,mark,mkmk \
  --output-file=src/assets/fonts/plus-jakarta-sans-subset.woff2
```

## Deploy

```bash
vercel --prod
```

## License

MIT — see [LICENSE](LICENSE).
