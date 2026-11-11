// src/components/CardAuraEffect.test.tsx - In-game Exclusive Card Visual Auras Test Suite
import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderToString } from 'react-dom/server';
import { CardAuraEffect } from './CardAuraEffect';

describe('CardAuraEffect Component', () => {
  it('returns empty/null for non-exclusive regular cards on both back and front layers (Zero Overhead)', () => {
    const htmlBack = renderToString(<CardAuraEffect cardId="TEK_01" layer="back" />);
    expect(htmlBack).toBe('');

    const htmlFront = renderToString(<CardAuraEffect cardId="TEK_01" layer="front" />);
    expect(htmlFront).toBe('');
  });

  it('renders Rendra TEK_38 with 20 high-density embers on back layer and null on front layer', () => {
    const htmlBack = renderToString(<CardAuraEffect cardId="TEK_38" layer="back" />);
    expect(htmlBack).toContain('demon-backlight');
    expect(htmlBack).toContain('pointer-events-none');
    expect(htmlBack).not.toContain('border: 2px solid');

    const emberCount = (htmlBack.match(/ember-radial/g) || []).length;
    expect(emberCount).toBe(20);

    const htmlFront = renderToString(<CardAuraEffect cardId="TEK_38" layer="front" />);
    expect(htmlFront).toBe('');
  });

  it('renders Bhumi TEK_36 with multi-layered leaves (both back and front layers)', () => {
    const htmlBack = renderToString(<CardAuraEffect cardId="TEK_36" layer="back" />);
    expect(htmlBack).toContain('emerald-backlight');
    const backLeavesCount = (htmlBack.match(/campus-leaf-shape/g) || []).length;
    expect(backLeavesCount).toBe(4);

    const htmlFront = renderToString(<CardAuraEffect cardId="TEK_36" layer="front" />);
    const frontLeavesCount = (htmlFront.match(/campus-leaf-shape/g) || []).length;
    expect(frontLeavesCount).toBe(4);
    expect(htmlFront).toContain('shadow-md');
  });

  it('renders Mahika TEK_37 with front-layer cyan-white sheen and diamond sparkles', () => {
    const htmlFront = renderToString(<CardAuraEffect cardId="TEK_37" layer="front" />);
    expect(htmlFront).toContain('cyan-sheen');
    expect(htmlFront).toContain('cyan-twinkle');
    expect(htmlFront).toContain('✦');
  });

  it('renders Fabian TEK_23 with front-layer metallic gold luster and 4-point gold stars', () => {
    const htmlFront = renderToString(<CardAuraEffect cardId="TEK_23" layer="front" />);
    expect(htmlFront).toContain('gold-sheen');
    expect(htmlFront).toContain('gold-twinkle');
    expect(htmlFront).toContain('★');
  });
});
