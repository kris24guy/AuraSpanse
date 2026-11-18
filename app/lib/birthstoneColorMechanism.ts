import { BIRTHSTONE_REFERENCES, type BirthstoneResonance } from './birthstoneResonance'

/** Twelve named color points for each of the twelve canonical birthstones (144 total). */
const STONE_TRAITS: Record<string, readonly string[]> = {
  Garnet: ['Devotion', 'Loyalty', 'Courage', 'Passion', 'Vitality', 'Protection', 'Grounding', 'Strength', 'Commitment', 'Warmth', 'Endurance', 'Faithfulness'],
  Amethyst: ['Calm', 'Intuition', 'Clarity', 'Serenity', 'Wisdom', 'Balance', 'Insight', 'Peace', 'Reflection', 'Sobriety', 'Patience', 'Stillness'],
  Aquamarine: ['Bravery', 'Honesty', 'Hope', 'Tranquility', 'Communication', 'Healing', 'Renewal', 'Openness', 'Trust', 'Flow', 'Light', 'Sincerity'],
  Diamond: ['Truth', 'Purity', 'Eternity', 'Brilliance', 'Innocence', 'Fortitude', 'Radiance', 'Permanence', 'Sparkle', 'Vow', 'Lustre', 'Resolve'],
  Emerald: ['Compassion', 'Growth', 'Harmony', 'Fertility', 'Love', 'Rebirth', 'Abundance', 'Generosity', 'Vision', 'Prosperity', 'Kindness', 'Fidelity'],
  Pearl: ['Gentleness', 'Moonlight', 'Grace', 'Beauty', 'Softness', 'Purity', 'Innocence', 'Calm', 'Wisdom', 'Patience', 'Serenity', 'Charm'],
  Ruby: ['Love', 'Passion', 'Vitality', 'Courage', 'Devotion', 'Energy', 'Fierceness', 'Warmth', 'Desire', 'Life', 'Power', 'Heart'],
  Peridot: ['Renewal', 'Light', 'Growth', 'Freshness', 'Hope', 'Healing', 'Joy', 'Clarity', 'Openness', 'Warmth', 'Vitality', 'Spring'],
  Sapphire: ['Loyalty', 'Truth', 'Wisdom', 'Clarity', 'Faith', 'Devotion', 'Calm', 'Insight', 'Protection', 'Honour', 'Serenity', 'Trust'],
  Opal: ['Wonder', 'Shifting', 'Mystery', 'Dream', 'Iridescence', 'Imagination', 'Play', 'Magic', 'Change', 'Colour', 'Spark', 'Vision'],
  Topaz: ['Confidence', 'Warmth', 'Joy', 'Generosity', 'Strength', 'Radiance', 'Abundance', 'Clarity', 'Hope', 'Friendship', 'Light', 'Cheer'],
  Turquoise: ['Protection', 'Openness', 'Communication', 'Healing', 'Balance', 'Courage', 'Friendship', 'Wisdom', 'Calm', 'Sky', 'Journey', 'Truth'],
}

export interface Hue2Target {
  label: string
  hex: string
  /** Position in the 374-point production emotion spectrum. */
  position: number
}

export interface Hue2Reveal {
  label: string
  name: string
  hex: string
  description: string
}

interface ColorPoint {
  stone: string
  name: string
  hex: string
  hue: number
  position: number
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function hexToHsl(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  const r = Number.parseInt(clean.slice(0, 2), 16) / 255
  const g = Number.parseInt(clean.slice(2, 4), 16) / 255
  const b = Number.parseInt(clean.slice(4, 6), 16) / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const delta = max - min
  let hue = 0
  if (delta !== 0) {
    if (max === r) hue = 60 * (((g - b) / delta) % 6)
    else if (max === g) hue = 60 * ((b - r) / delta + 2)
    else hue = 60 * ((r - g) / delta + 4)
  }
  if (hue < 0) hue += 360
  const lightness = (max + min) / 2
  const saturation = delta === 0 ? 0 : delta / (1 - Math.abs(2 * lightness - 1))
  return [hue, saturation * 100, lightness * 100]
}

function hslToHex(hue: number, saturation: number, lightness: number): string {
  const h = ((hue % 360) + 360) % 360
  const s = clamp(saturation, 0, 100) / 100
  const l = clamp(lightness, 0, 100) / 100
  const chroma = (1 - Math.abs(2 * l - 1)) * s
  const x = chroma * (1 - Math.abs((h / 60) % 2 - 1))
  const m = l - chroma / 2
  const [r, g, b] = h < 60 ? [chroma, x, 0]
    : h < 120 ? [x, chroma, 0]
      : h < 180 ? [0, chroma, x]
        : h < 240 ? [0, x, chroma]
          : h < 300 ? [x, 0, chroma]
            : [chroma, 0, x]
  return '#' + [r, g, b].map((channel) => Math.round((channel + m) * 255).toString(16).padStart(2, '0')).join('').toUpperCase()
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  return [0, 2, 4].map((offset) => Number.parseInt(clean.slice(offset, offset + 2), 16)) as [number, number, number]
}

function rgbToHex(channels: number[]): string {
  return '#' + channels.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('').toUpperCase()
}

function hueFromHex(hex: string): number {
  return hexToHsl(hex)[0]
}

function hueDistance(first: number, second: number): number {
  const distance = Math.abs(first - second)
  return Math.min(distance, 360 - distance)
}

function circularPositionDistance(first: number, second: number): number {
  const distance = Math.abs(first - second)
  return Math.min(distance, 1 - distance)
}

function build144ColorBank(): ColorPoint[] {
  return Object.values(BIRTHSTONE_REFERENCES).flatMap((reference, stoneIndex) => {
    const traits = STONE_TRAITS[reference.name]
    if (!traits || traits.length !== 12) throw new Error(`The 144-color bank is incomplete for ${reference.name}`)
    const [baseHue, baseSaturation, baseLightness] = hexToHsl(reference.hex)
    return traits.map((trait, traitIndex) => {
      const hueOffset = (traitIndex - 5.5) * 2.5
      const lightnessOffset = (traitIndex - 5.5) * 1.8
      const saturationOffset = ((traitIndex % 3) - 1) * 4
      const colorIndex = stoneIndex * 12 + traitIndex
      return {
        stone: reference.name,
        name: `${reference.name} ${trait}`,
        hex: hslToHex(baseHue + hueOffset, baseSaturation + saturationOffset, baseLightness + lightnessOffset),
        hue: (baseHue + hueOffset + 360) % 360,
        position: colorIndex / 143,
      }
    })
  })
}

const BIRTHSTONE_COLOR_BANK_144 = build144ColorBank()

function blendHex(colors: string[]): string {
  const rgb = colors.map(hexToRgb)
  return rgbToHex([0, 1, 2].map((channel) => rgb.reduce((sum, item) => sum + item[channel], 0) / rgb.length))
}

/**
 * Returns four Hue 2 color points selected from the actual birthstone's 12 entries
 * in the full 144-color mechanism, followed by their equal-weight RGB blend.
 */
export function getHue2RevealSequence(
  birthstone: BirthstoneResonance,
  targets: Hue2Target[],
): Hue2Reveal[] {
  if (targets.length !== 4) throw new Error('Hue 2 needs the four ordered Hue 1 source colors')
  const stoneColors = BIRTHSTONE_COLOR_BANK_144.filter((color) => color.stone === birthstone.name)
  if (stoneColors.length !== 12) throw new Error(`Expected 12 Hue 2 colors for ${birthstone.name}`)

  const used = new Set<string>()
  const selected = targets.map((target, index) => {
    const targetHue = hueFromHex(target.hex)
    const targetPosition = clamp(target.position / 373, 0, 1)
    const ranked = stoneColors
      .filter((color) => !used.has(color.name))
      .map((color) => {
        const distance = hueDistance(targetHue, color.hue) + circularPositionDistance(targetPosition, color.position) * 180
        return { color, distance }
      })
      .sort((a, b) => a.distance - b.distance)
    const point = ranked[0]?.color
    if (!point) throw new Error(`Could not select Hue 2 color ${index + 1} for ${birthstone.name}`)
    used.add(point.name)
    return {
      label: target.label,
      name: point.name,
      hex: point.hex,
      description: `${point.name} is the closest unused point in the 144-color bank for this Hue 1 stage, filtered to ${birthstone.name}'s twelve birthstone-derived colors.`,
    }
  })

  const blend = blendHex(selected.map((point) => point.hex))
  return [
    ...selected,
    {
      label: 'GEMSTONE-DERIVED BLEND',
      name: `${birthstone.name} · Hue 2 Blend`,
      hex: blend,
      description: `Equal-weight RGB blend of the four revealed ${birthstone.name} colors: ${selected.map((point) => point.name.replace(`${birthstone.name} `, '')).join(', ')}.`,
    },
  ]
}

export const BIRTHSTONE_COLOR_BANK_SIZE = BIRTHSTONE_COLOR_BANK_144.length
