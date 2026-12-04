export type StaticClientLogo = {
  name: string
  image: string
  // Tile colour behind the logo, matched to the artwork's own background
  background: string
  // Artwork that already has its background baked in fills the whole tile
  fullBleed?: boolean
}

// Shown after the client logos managed in the CMS (Clients collection)
export const staticClientLogos: StaticClientLogo[] = [
  { name: 'BBI', image: '/images/clients/bbi.png', background: '#ffffff' },
  { name: 'PVCU', image: '/images/clients/pvcu.png', background: '#1b1711', fullBleed: true },
  {
    name: 'Citadel Information Services',
    image: '/images/clients/citadel.png',
    background: '#ffffff',
  },
  {
    name: 'Deloitte USI',
    image: '/images/clients/deloitte.png',
    background: '#000000',
    fullBleed: true,
  },
]
