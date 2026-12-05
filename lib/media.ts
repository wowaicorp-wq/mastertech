export type GalleryImage = {
  src: string
  alt: string
}

export type GallerySet = {
  /** Number of frames to reserve while real screenshots are not uploaded yet. */
  slots: number
  images: GalleryImage[]
}

/**
 * Add real screenshots here once uploaded, e.g.
 * { src: '/images/runpad-pro/theme-1.jpg', alt: 'Runpad Pro theme — dark violet' }
 * Frames without an image render as an "awaiting upload" slot.
 */
export const media: Record<
  'runpadPro' | 'runpadShell' | 'serverSystems' | 'customThemes' | 'stopBmp',
  GallerySet
> = {
  runpadPro: {
    slots: 2,
    images: [
      {
        src: '/images/runpad-pro/theme-cyan.jpg',
        alt: 'Runpad Pro desktop — cyan neon circuit theme with MasterTech logo and game category folders',
      },
      {
        src: '/images/runpad-pro/theme-lime.jpg',
        alt: 'Runpad Pro desktop — lime neon theme with MasterTech logo and gold game category folders',
      },
    ],
  },
  runpadShell: { slots: 3, images: [] },
  serverSystems: { slots: 3, images: [] },
  customThemes: {
    slots: 10,
    images: [
      { src: '/images/custom-themes/theme-01.png', alt: 'Custom Runpad theme — white neon circuit frame with MasterTech heptagon badge' },
      { src: '/images/custom-themes/theme-02.png', alt: 'Custom Runpad theme — cyan neon circuit frame with MasterTech heptagon badge' },
      { src: '/images/custom-themes/theme-03.png', alt: 'Custom Runpad theme — gold MasterTech circle logo on black with glowing diagonal stripes' },
      { src: '/images/custom-themes/theme-04.png', alt: 'Custom Runpad theme — Master Cyber Zone samurai emblem over a red moonlit landscape' },
      { src: '/images/custom-themes/theme-05.png', alt: 'Custom Runpad theme — Joker painting with red game category tabs and dock' },
      { src: '/images/custom-themes/theme-06.png', alt: 'Custom Runpad theme — Master Gaming red X logo on deep blue with category tabs' },
      { src: '/images/custom-themes/theme-07.png', alt: 'Custom Runpad ProMod theme — blue light waves with glass navigation and dock' },
      { src: '/images/custom-themes/theme-08.png', alt: 'Custom Runpad theme — Samuray Game Club mask logo on graphite background' },
      { src: '/images/custom-themes/theme-09.png', alt: 'Custom Runpad theme — red neon rings on black with club logo' },
      { src: '/images/custom-themes/theme-10.png', alt: 'Custom Runpad ProMod theme — dark carbon texture with chrome rails' },
    ],
  },
  stopBmp: {
    slots: 10,
    images: [
      { src: '/images/stop-bmp/stop-01.jpg', alt: 'stop.bmp for Squad Premium Game Club — soldier silhouettes with the Uzbek flag, PC 1' },
      { src: '/images/stop-bmp/stop-02.jpg', alt: 'stop.bmp Gaming — Thor with red cape on black background, PC 2' },
      { src: '/images/stop-bmp/stop-03.jpg', alt: 'stop.bmp for 808 Game Club — soldier with sniper rifle and fiery explosion, PC 3' },
      { src: '/images/stop-bmp/stop-04.jpg', alt: 'stop.bmp Alliance — two operator silhouettes on orange stripes, PC 4' },
      { src: '/images/stop-bmp/stop-05.jpg', alt: 'stop.bmp for Avazaka Game House — masked soldier on a smoky street, PC 5' },
      { src: '/images/stop-bmp/stop-06.jpg', alt: 'stop.bmp Joker — black and white illustration, PC 6' },
      { src: '/images/stop-bmp/stop-07.jpg', alt: 'stop.bmp for Qariyalar Game Club — five veteran soldiers illustration, PC 7' },
      { src: '/images/stop-bmp/stop-08.jpg', alt: 'stop.bmp Squid Game — three masked guards in pink, PC 8' },
      { src: '/images/stop-bmp/stop-10.jpg', alt: 'stop.bmp for Wolf Game Club — wolf in snowy mountains, PC 10' },
      { src: '/images/stop-bmp/stop-12.jpg', alt: 'stop.bmp — armored soldier in flames with a red number 12, PC 12' },
    ],
  },
}

export const contacts = {
  phones: ['+998913554838', '+998773046866'],
  phoneLabels: ['+998 91 355 48 38', '+998 77 304 68 66'],
  telegramHandle: '@mastertechuz',
  telegramUrl: 'https://t.me/mastertechuz',
}
