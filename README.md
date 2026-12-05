# Sudu

**How many teaspoons of sugar are in your mamak drink?**

Sudu ("spoon" in Malay) shows sourced sugar estimates for 15 everyday Malaysian mamak and kopitiam drinks, drawn as teaspoons. Built for the Peninsula Innovation Hackathon (December 2026).

## Why

Made-to-order drinks are the one place a Malaysian sees no sugar number: no label, no sugar tax, and Nutri-Grade labelling reaches freshly prepared drinks only in a later phase. No published laboratory measurement of a freshly made mamak teh tarik could be found, so Sudu shows what is published, as a range, with every source linked.

## The dataset

`data/drinks.json` is the open dataset. For each drink:

- `gramsLow` / `gramsHigh`: the lowest and highest per-glass figure across sources
- `sources`: every figure used, with URL, and what kind of source it is (`label`, `government`, `media-estimate`)
- `lighter`: the lighter orders (kurang manis, kosong, O, C)

Rules:

- A drink is included only if at least two independent sources give a figure.
- 1 teaspoon = 5 g, following the Perak state health department's sugar fact sheet.
- Singapore kopitiam nutrition labels (Toast Box) are used as the best-grounded comparable figures. They are total sugar, so milk drinks include lactose, and cup sizes differ from Malaysian glasses.
- Drinks left out for having only one source: limau ais, teh halia, Nescafe tarik.

## Limitations

These are estimates, not measurements. Glass size and recipe vary by stall. Not medical advice.

## Run

```bash
npm install
npm test     # unit tests for conversion logic and dataset rules
npm run build  # static export to out/
```

## Credits

Built during the event, solo. Next.js, TypeScript, Vitest. AI assistance: Claude (Anthropic) helped research sources and write code. Sugar figures: see the `sources` field of each drink.

## Licence

Code: MIT. Dataset: CC BY 4.0, credit the original sources listed for each drink.
