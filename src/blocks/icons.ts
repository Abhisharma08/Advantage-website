/** Controlled icon set for feature lists (no arbitrary SVG uploads). Paths are 24×24 stroke icons drawn for this project. */
export const ICONS = {
  store: 'M3 9l1.5-5h15L21 9M3 9h18M3 9v11h18V9M8 20v-6h8v6',
  billboard: 'M3 4h18v10H3zM8 14v6M16 14v6M6 20h12',
  megaphone: 'M3 10v4h3l7 4V6L6 10H3zM16 9a3 3 0 010 6M19 7a6 6 0 010 10',
  users: 'M9 11a3 3 0 100-6 3 3 0 000 6zM3 20a6 6 0 0112 0M17 11a3 3 0 100-6M21 20a6 6 0 00-4-5.6',
  bus: 'M5 4h14v12H5zM5 10h14M8 16v3M16 16v3M8 13h.01M16 13h.01',
  map: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6',
  chart: 'M4 20V10M10 20V4M16 20v-7M3 20h18',
  screen: 'M3 5h18v11H3zM9 20h6M12 16v4',
  gift: 'M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0',
  pin: 'M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z',
  check: 'M4 12l5 5L20 6',
  phone: 'M5 4h4l2 5-3 2a11 11 0 005 5l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',
  layers: 'M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5',
} as const

export type IconName = keyof typeof ICONS

export const ICON_OPTIONS = (Object.keys(ICONS) as IconName[]).map((value) => ({
  label: value.charAt(0).toUpperCase() + value.slice(1),
  value,
}))
