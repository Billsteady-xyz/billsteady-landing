# BillSteady Landing

The public landing page for BillSteady — pay real Nigerian bills (DisCo,
airtime, data, school fees) straight from a Stellar wallet, in XLM or
USDC, non-custodially. Astro + Tailwind v4, deployed to Vercel.

**Live:** https://billsteady-landing.vercel.app

## Status

As of 2026-11-12, this reflects a pivot from the original "naira bill
planner, no crypto" product to a non-custodial Stellar/stablecoin bill-pay
app — see [CLAUDE.md](CLAUDE.md) for why and what carries over (the
non-custodial principle, the contracts repo's security model) versus what
doesn't (the daily-savings planning concept, the old planner UI).

billsteady-web has since been rebuilt to match: it is live at
https://billsteady-web.vercel.app, with wallet connect and SEP-10 sign-in
working for real. Paying a bill is still gated on a deployed backend and a
VTpass account, so the app is honest about that rather than pretending the
full flow is live. This page links to the real app, not its source.

One page: hero, problem, how-it-works, trust/safety points, CTA. ~44KB
total page weight. No backend, no forms, no tracking.

The primary CTA links to the deployed
[billsteady-web](https://billsteady-web.vercel.app) app. `APP_URL` in
`src/pages/index.astro` is the single place to change it.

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

## Deploy

```bash
vercel --prod
```

## License

MIT — see [LICENSE](LICENSE).
