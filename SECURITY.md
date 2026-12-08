# Security

This is a static marketing site (Astro, deployed on Vercel). It has no
backend, no user accounts, no forms that collect personal data, and never
touches funds or keys. The app it links to, and its security model, live in
[billsteady-web](https://github.com/Billsteady-xyz/billsteady-web/blob/main/SECURITY.md)
and [billsteady-backend](https://github.com/Billsteady-xyz/billsteady-backend/blob/main/SECURITY.md).

Relevant risks here are content and supply-chain ones: a tampered link to
the app (phishing), or a compromised npm dependency in the build.

## Reporting a vulnerability

Please report security issues privately, not in a public issue: use GitHub's
private vulnerability reporting (this repo's **Security** tab → **Report a
vulnerability**). Do not disclose a suspected vulnerability in an issue or PR
until it has been addressed.
