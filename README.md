# Tacit, explained

A premium, one-page visual explainer for [Tacit](https://tacit.finance), built for [POIDH bounty #1578](https://poidh.xyz/base/bounty/1578).

## What it explains

- Bitcoin metaprotocol operations in Taproot envelopes
- Confidential amounts using Pedersen commitments and range proofs
- Deterministic, indexer-validated state
- The immutable Ethereum confidential pool
- SP1 zero-knowledge reflection between Bitcoin and Ethereum
- The separate TAC-only Tacit chain validity rollup
- Verified TAC properties, including the fixed 21 million supply
- Private sends, swaps, borrowing and farming
- A precise breakdown of what is hidden and what remains public
- Current limitations and trust assumptions

## Design

The page uses a cinematic, spatial visual language without a heavy 3D runtime. CSS 3D transforms, a small canvas particle field, inline geometric illustrations and scroll-triggered motion keep the experience lightweight. Content and diagrams remain fully readable when JavaScript is disabled; motion is removed when `prefers-reduced-motion` is enabled.

## Primary sources

1. [Tacit website](https://tacit.finance)
2. [Normative SPEC.md](https://github.com/src-company/tacit/blob/main/SPEC.md)
3. [Whitepaper v1](https://github.com/src-company/tacit/blob/main/whitepaper/WHITEPAPER.md)
4. [Bridge documentation](https://github.com/src-company/tacit/blob/main/docs/BRIDGE.md)
5. [Ethereum pool documentation](https://github.com/src-company/tacit/blob/main/docs/EVM-POOL.md)
6. [Tacit chain specification](https://github.com/src-company/tacit/blob/main/docs/TACIT-BLOCKS.md)
7. [TAC documentation](https://github.com/src-company/tacit/blob/main/docs/TAC.md)
8. [Deployments and explorer links](https://github.com/src-company/tacit/blob/main/docs/DEPLOYMENTS.md)

Technical claims were checked against these project-controlled primary sources on 4 December 2026. The site is an independent summary and is not affiliated with Tacit.

## Run locally

No build step or package installation is required.

```bash
python3 -m http.server 8080
```

Open <http://localhost:8080>.

## Deployment

This is a static site. Configure GitHub Pages with **Deploy from a branch**, **main**, and **/ (root)**. Recommended free deployment: GitHub Pages from the repository root.

In GitHub:

1. Merge the `build` branch to `main`.
2. Open **Settings → Pages**.
3. Set **Source** to **Deploy from a branch**.
4. Select **Branch: main** and **Folder: / (root)**.
5. Save and wait for GitHub Pages to publish.

Expected URL after a successful Pages deployment: `https://oscar5858-sudo.github.io/tacit-one-page/`

The expected URL is not claimed as live until GitHub Pages reports a successful deployment.

## Files

- `index.html` — semantic one-page content, metadata and structured data
- `styles.css` — responsive design, CSS 3D and reduced-motion handling
- `app.js` — navigation, menu, reveal effects and the lightweight hero field
- `og.svg` — 1200×630 Open Graph artwork referencing bounty #1578
- `favicon.svg` — site icon
- `robots.txt` and `sitemap.xml` — basic crawl metadata

## Bounty submission checklist

- [x] Single, self-contained narrative page
- [x] Main required technical components explained
- [x] Public/private distinction
- [x] Direct links to primary sources and deployments
- [x] Original bounty backlink
- [x] Open-source repository
- [x] Open Graph artwork naming bounty #1578
- [x] Responsive layout and reduced-motion support
- [ ] Confirm public GitHub Pages deployment
- [ ] Capture a screenshot and submit the claim to POIDH before **Sunday, 6 December 2026 at 11:59 PM PST**

## License

MIT
