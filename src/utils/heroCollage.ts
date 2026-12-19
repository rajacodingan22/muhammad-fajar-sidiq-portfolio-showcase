export interface CollageCard {
  id: number;
  /** Normalized horizontal slot around focal center (-1..1) */
  ox: number;
  /** Normalized vertical slot around focal center (-1..1) */
  oy: number;
  /** Normalized depth from far (0.18) to near foreground (1.08) */
  z: number;
  /** Slow, relaxed forward zoom velocity per second */
  vz: number;
  /** Gentle lateral drift per second */
  vx: number;
  /** Gentle vertical drift per second */
  vy: number;
  /** Base card width relative to viewport width at z=1 */
  baseWidthRatio: number;
  /** Card aspect ratio (width / height) */
  aspect: number;
  /** Photo index into photo list */
  photoIndex: number;
  /** Assigned spatial slot index to keep spacing clean without clumping */
  slotIndex: number;
}

export interface DustMote {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  vy: number;
  vx: number;
  phase: number;
}

export interface DrawRect {
  x: number;
  y: number;
  width: number;
  height: number;
  opacity: number;
  z: number;
}

// 8 balanced angular sectors around the showcase focal center so cards fan out evenly without leaving dead zones or piling up
const SPATIAL_SLOTS: ReadonlyArray<{ ox: number; oy: number }> = [
  { ox: -0.58, oy: -0.52 },
  { ox: 0.56, oy: 0.52 },
  { ox: 0.54, oy: -0.56 },
  { ox: -0.54, oy: 0.54 },
  { ox: 0.04, oy: -0.58 },
  { ox: -0.04, oy: 0.58 },
  { ox: 0.62, oy: 0.02 },
  { ox: -0.56, oy: -0.02 },
];

function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function createCollageCards(
  cardCount: number,
  photoCount: number
): CollageCard[] {
  const safePhotos = Math.max(1, photoCount);
  const count = Math.max(1, Math.min(cardCount, 12));
  const cards: CollageCard[] = [];

  for (let i = 0; i < count; i++) {
    // Evenly staggered depths across the entire tunnel
    const z = 0.2 + (i / count) * 0.84;
    const slotIndex = i % SPATIAL_SLOTS.length;
    const slot = SPATIAL_SLOTS[slotIndex];

    const aspects = [1.46, 1.35, 1.5, 1.38];
    const aspect = aspects[i % aspects.length];
    const baseWidthRatio = 0.145 + seededUnit(i + 11) * 0.024;

    cards.push({
      id: i,
      ox: slot.ox,
      oy: slot.oy,
      z,
      // Smooth, unmistakably alive ambient video drift (~18-24s full depth glide)
      vz: 0.038 + seededUnit(i + 31) * 0.014,
      vx: slot.ox * 0.018 + (seededUnit(i + 53) - 0.5) * 0.008,
      vy: slot.oy * 0.015 + (seededUnit(i + 71) - 0.5) * 0.006,
      baseWidthRatio,
      aspect,
      photoIndex: i % safePhotos,
      slotIndex,
    });
  }

  return cards;
}

export function advanceCollageCards(
  cards: CollageCard[],
  dtSeconds: number,
  photoCount: number
): void {
  const safeDt = Math.min(0.05, Math.max(0, dtSeconds));
  const safePhotos = Math.max(1, photoCount);

  for (let i = 0; i < cards.length; i++) {
    const c = cards[i];
    c.z += c.vz * safeDt;
    c.ox += c.vx * safeDt;
    c.oy += c.vy * safeDt;

    if (c.z >= 1.1) {
      c.z = 0.18 + ((c.z - 1.1) % 0.06);
      c.slotIndex = (c.slotIndex + 3) % SPATIAL_SLOTS.length;
      const slot = SPATIAL_SLOTS[c.slotIndex];
      c.ox = slot.ox;
      c.oy = slot.oy;
      c.vx = slot.ox * 0.018 + (seededUnit(c.id + 53) - 0.5) * 0.008;
      c.vy = slot.oy * 0.015 + (seededUnit(c.id + 71) - 0.5) * 0.006;
      c.photoIndex = (c.photoIndex + cards.length) % safePhotos;
    }
  }
}

export function computeCardDrawRect(
  card: CollageCard,
  viewportWidth: number,
  viewportHeight: number,
  isDesktop: boolean
): DrawRect {
  // Desktop focuses cleanly in the right stage (x: 44%..96%); mobile balances across full canvas
  const focalX = isDesktop ? viewportWidth * 0.69 : viewportWidth * 0.5;
  const focalY = viewportHeight * 0.5;

  // Perspective radial expansion: distant cards populate center stage, closer cards glide smoothly outward
  const depthScale = isDesktop ? 0.5 + card.z * 0.6 : 0.52 + card.z * 0.48;
  const radialFactor = 0.48 + card.z * 0.68;
  const spreadX = (isDesktop ? viewportWidth * 0.27 : viewportWidth * 0.44) * radialFactor;
  const spreadY = viewportHeight * (isDesktop ? 0.44 : 0.45) * radialFactor;

  const minBaseWidth = isDesktop ? 172 : 128;
  const width = Math.max(
    minBaseWidth * depthScale,
    viewportWidth * card.baseWidthRatio * depthScale
  );
  const height = width / card.aspect;

  const cx = focalX + card.ox * spreadX;
  const cy = focalY + card.oy * spreadY;

  // Gentle fade-in and fade-out transitions at the depth boundaries
  let opacity = 1;
  if (card.z < 0.3) {
    opacity = Math.max(0, (card.z - 0.18) / 0.12);
  } else if (card.z > 0.86) {
    opacity = Math.max(0, 1 - (card.z - 0.86) / 0.24);
  }

  const depthTone = isDesktop
    ? 0.56 + Math.min(1, card.z) * 0.44
    : 0.72 + Math.min(1, card.z) * 0.28;

  return {
    x: cx - width / 2,
    y: cy - height / 2,
    width,
    height,
    opacity: Math.max(0, Math.min(1, opacity * depthTone)),
    z: card.z,
  };
}

export function createDustMotes(count: number): DustMote[] {
  const motes: DustMote[] = [];
  for (let i = 0; i < count; i++) {
    motes.push({
      x: seededUnit(i * 3 + 5),
      y: seededUnit(i * 5 + 17),
      radius: 0.9 + seededUnit(i * 7 + 23) * 1.9,
      alpha: 0.22 + seededUnit(i * 11 + 29) * 0.5,
      vy: -(0.006 + seededUnit(i * 13 + 37) * 0.011),
      vx: (seededUnit(i * 17 + 41) - 0.45) * 0.005,
      phase: seededUnit(i * 19 + 43) * Math.PI * 2,
    });
  }
  return motes;
}

export function advanceDustMotes(motes: DustMote[], dtSeconds: number): void {
  const safeDt = Math.min(0.05, Math.max(0, dtSeconds));
  for (let i = 0; i < motes.length; i++) {
    const m = motes[i];
    m.x += m.vx * safeDt;
    m.y += m.vy * safeDt;
    m.phase += safeDt * 1.1;

    if (m.y < -0.05) m.y = 1.05;
    if (m.x < -0.05) m.x = 1.05;
    if (m.x > 1.05) m.x = -0.05;
  }
}
