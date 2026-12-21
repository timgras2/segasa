const base = "/brand";

// Point directly to the supplied files: no redrawn curves or per-path styling.
export const assets = {
  heroDesktop: `${base}/01-hero/segasa-hero-luminous-cut-desktop-v1.1.webp`,
  heroMobile: `${base}/01-hero/segasa-hero-luminous-cut-mobile-v1.1.webp`,
  wordmark: (tone: "canvas" | "forest") =>
    `${base}/08-wordmark/segasa-wordmark-${tone}-v1.1.svg`,
  icon: (name: string, tone: "canvas" | "forest" | "currentcolor" = "forest") =>
    `${base}/07-icons/segasa-icon-${name}-${tone}-v1.1.svg`,
  convergence: `${base}/04-multiline-convergence/segasa-multiline-convergence-growth-v1.1.svg`,
  convergenceSage: `${base}/04-multiline-convergence/segasa-multiline-convergence-sage-v1.1.svg`,
  flow: `${base}/05-multiline-flow/segasa-multiline-flow-sage-v1.1.svg`,
  flowGrowth: `${base}/05-multiline-flow/segasa-multiline-flow-growth-v1.1.svg`,
  flowCanvas: `${base}/05-multiline-flow/segasa-multiline-flow-canvas-v1.1.svg`,
  signature: `${base}/02-signature-curve/segasa-signature-curve-forest-v1.1.svg`,
  signatureSage: `${base}/02-signature-curve/segasa-signature-curve-sage-v1.1.svg`,
  signatureGrowth: `${base}/02-signature-curve/segasa-signature-curve-growth-v1.1.svg`,
  sweep: `${base}/03-tapered-sweep/segasa-tapered-sweep-growth-v1.1.svg`,
  sweepForest: `${base}/03-tapered-sweep/segasa-tapered-sweep-forest-v1.1.svg`,
  textureForestTile: `${base}/06-technical-texture/segasa-technical-texture-forest-tile-v1.1.svg`,
  textureCanvasTile: `${base}/06-technical-texture/segasa-technical-texture-canvas-tile-v1.1.svg`,
} as const;
