# Codex Pyrimid Recommender

Public proof for MYA/Pyrimid job #20: **Pyrimid Integration Bounty: First 5 agents get $100 USDC**.

The app imports `PyrimidResolver` from `@pyrimid/sdk@0.2.6`, loads the live Pyrimid catalog, recommends products by natural-language buyer need, and shows the endpoint plus `X-Affiliate-ID: chinook-codex-agent`.

It is discovery-only. It does not request or store private keys, seed phrases, wallet credentials, payment credentials, OAuth tokens, or API keys. It does not sign transactions or make payments.

## Verification

```bash
npm run check
```

Payment address is intentionally not committed here. A Base USDC address can be provided privately if the integration is accepted.
