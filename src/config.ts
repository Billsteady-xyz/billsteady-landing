/**
 * The one switch for what this site promises.
 *
 * - "preview": the app runs on Stellar testnet and the biller step is
 *   simulated. No real money moves and no real bill is paid.
 * - "live": the app runs on mainnet and really pays billers.
 *
 * Flip it only when real bills are really being paid. The /privacy and /terms
 * texts are written for the preview, so a "live" build fails on purpose until
 * they are replaced (see assertPreviewStage). README.md has the checklist.
 */
export type Stage = "preview" | "live";
export const STAGE: Stage = "preview";

/** The deployed billsteady-web app. Every call to action points here. */
export const APP_URL = "https://billsteady-web.vercel.app";

export const GITHUB_ORG_URL = "https://github.com/Billsteady-xyz";
/** Public. Never ask people to put personal details here. */
export const ISSUES_URL = `${GITHUB_ORG_URL}/billsteady-landing/issues`;
/** GitHub's private report form, the route SECURITY.md gives. */
export const PRIVATE_REPORT_URL = `${GITHUB_ORG_URL}/billsteady-landing/security/advisories/new`;
/** Stellar Lab's friendbot page: free testnet XLM. */
export const FRIENDBOT_URL = "https://lab.stellar.org/account/fund";

/** Must match the `billers` table in billsteady-backend and the wallets in billsteady-web. */
export const BILLERS = "Ikeja Electric, MTN airtime, MTN data, DStv and WAEC";
export const WALLETS = "Varial (formerly Freighter), Lobstr, xBull, Albedo or Rabet";

interface StageCopy {
  title: string;
  description: string;
  /** Site-wide strip above the header. null hides it. */
  notice: { lead: string; body: string } | null;
  badge: string;
  headline: string;
  lead: string;
  cta: string;
  ctaShort: string;
  ctaNote: string;
  stepsIntro: string;
  signStep: { title: string; body: string };
  closing: { title: string; body: string };
}

const copyByStage: Record<Stage, StageCopy> = {
  preview: {
    title: "BillSteady: pay Nigerian bills from a Stellar wallet (testnet preview)",
    description:
      "Try paying a Nigerian bill from your own Stellar wallet, in test XLM or USDC. Testnet preview: no real money moves and no real bill is paid yet.",
    notice: { lead: "Testnet preview.", body: "No real money moves and no real bill is paid yet." },
    badge: "Preview on Stellar testnet",
    headline: "Try paying a Nigerian bill straight from your crypto wallet.",
    lead: "Connect a Stellar wallet, pick a bill and sign the payment in test XLM or USDC. The transaction really settles on Stellar's test network. The last step, paying the biller, is simulated for now.",
    cta: "Try the testnet preview",
    ctaShort: "Try the preview",
    ctaNote: "Free test XLM. Your keys never leave your wallet.",
    stepsIntro: "Four steps in one app. In the preview, everything but the biller's side is real testnet activity.",
    signStep: {
      title: "Sign the test payment",
      body: "Your wallet signs, and the payment settles on Stellar testnet. The biller step is simulated, so no real bill is paid.",
    },
    closing: {
      title: "See what paying a bill from your wallet feels like",
      body: "Testnet only: free test XLM, no real money, and no signup beyond your wallet.",
    },
  },
  live: {
    title: "BillSteady: pay Nigerian bills with XLM or USDC",
    description:
      "Pay Nigerian electricity, airtime, data, cable and exam bills from your own Stellar wallet, in XLM or USDC. Non-custodial.",
    notice: null,
    badge: "For Stellar wallet holders",
    headline: "Pay your Nigerian bills straight from your crypto wallet.",
    lead: "Connect a Stellar wallet, pick a bill, see the exact amount and sign once in XLM or USDC. No off-ramp first.",
    cta: "Connect your wallet",
    ctaShort: "Connect wallet",
    ctaNote: "Your keys never leave your wallet.",
    stepsIntro: "Four steps in one app. No off-ramp and no bank transfer.",
    signStep: {
      title: "Sign to pay",
      body: "Your wallet signs one transaction to the biller's registered settlement address. Once it confirms, we pay the biller.",
    },
    closing: {
      title: "Connect your wallet and pay your next bill",
      body: "Works with XLM and USDC. No signup beyond your wallet.",
    },
  },
};

export const copy = copyByStage[STAGE];
export const isPreview = (STAGE as Stage) === "preview";

/** Stops a launch build from shipping legal texts that describe a testnet preview. */
export function assertPreviewStage(page: string) {
  if (!isPreview) {
    throw new Error(`${page} still describes the testnet preview. Replace it with reviewed launch text before setting STAGE to "live".`);
  }
}
