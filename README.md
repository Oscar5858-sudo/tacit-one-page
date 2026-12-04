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

## Run locally

No build step or package installation is required.

```bash
python3 -m http.server 8080
```

Open <http://localhost:8080>.

## Deployment

This is a static site. Configure GitHub Pages with **Deploy from a branch**, **main**, and **/ (root)**.

Expected URL after a successful Pages deployment: `https://oscar5858-sudo.github.io/tacit-one-page/`

The expected URL is not claimed as live until GitHub Pages reports a successful deployment.

## Files

- `index.html` — semantic one-page content and metadata
- `styles.css` — responsive design, CSS 3D, and reduced-motion handling
- `app.js` — navigation, reveal effects, and lightweight hero field
- `og.svg` — 1200×630 Open Graph artwork
- `favicon.svg` — site icon
- `robots.txt` and `sitemap.xml` — crawl metadata

## License

MIT
