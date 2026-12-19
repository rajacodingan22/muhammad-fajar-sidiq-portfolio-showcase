import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceCollageCards,
  advanceDustMotes,
  computeCardDrawRect,
  createCollageCards,
  createDustMotes,
} from './heroCollage';

test('createCollageCards distributes well-spaced cards across depth with valid photo indices', () => {
  const cards = createCollageCards(10, 14);
  assert.equal(cards.length, 10);
  for (const card of cards) {
    assert.ok(card.z >= 0.18 && card.z <= 1.1);
    assert.ok(card.photoIndex >= 0 && card.photoIndex < 14);
    assert.ok(card.vz >= 0.03 && card.vz <= 0.07);
  }
});

test('advanceCollageCards moves smoothly and wraps cleanly at foreground boundary', () => {
  const cards = createCollageCards(10, 14);
  const initialZ = cards[0].z;
  advanceCollageCards(cards, 0.04, 14);
  assert.ok(cards[0].z > initialZ);

  cards[0].z = 1.09;
  cards[0].vz = 0.5;
  const oldPhoto = cards[0].photoIndex;
  advanceCollageCards(cards, 0.04, 14);
  assert.ok(cards[0].z >= 0.18 && cards[0].z < 0.28);
  assert.notEqual(cards[0].photoIndex, oldPhoto);
});

test('computeCardDrawRect produces positive bounded dimensions on desktop and mobile', () => {
  const cards = createCollageCards(8, 14);
  const desktopRect = computeCardDrawRect(cards[4], 1440, 720, true);
  assert.ok(desktopRect.width > 0 && desktopRect.height > 0);
  assert.ok(desktopRect.opacity >= 0 && desktopRect.opacity <= 1);

  const mobileRect = computeCardDrawRect(cards[4], 390, 620, false);
  assert.ok(mobileRect.width >= 60 && mobileRect.width <= 240);
  assert.ok(mobileRect.opacity >= 0 && mobileRect.opacity <= 1);
});

test('advanceDustMotes wraps particles upward seamlessly', () => {
  const motes = createDustMotes(10);
  motes[0].y = -0.04;
  motes[0].vy = -1.0;
  advanceDustMotes(motes, 0.04);
  assert.equal(motes[0].y, 1.05);
});
