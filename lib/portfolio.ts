export const portfolioCategories = ['setup', 'runpad', 'themes', 'servers', 'other'] as const
export type PortfolioCategory = (typeof portfolioCategories)[number]

export type PortfolioImage = {
  src: string
  alt: string
  /** Original pixel size — keeps the real aspect ratio without cropping. */
  width: number
  height: number
  category: PortfolioCategory
}

/**
 * Real MasterTech projects. To add a photo, drop it in /public/images/our-work/
 * and append an entry, e.g.
 * { src: '/images/our-work/club-01.jpg', alt: 'Samuray Game Club — 20 PC hall', width: 1600, height: 1067, category: 'setup' }
 */
export const portfolio: PortfolioImage[] = [
  {
    src: '/images/our-work/1.jpg',
    alt: 'MasterTech project 1',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/2.jpg',
    alt: 'MasterTech project 2',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/3.jpg',
    alt: 'MasterTech project 3',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/4.jpg',
    alt: 'MasterTech project 4',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/5.jpg',
    alt: 'MasterTech project 5',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/6.jpg',
    alt: 'MasterTech project 6',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/7.jpg',
    alt: 'MasterTech project 7',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/8.jpg',
    alt: 'MasterTech project 8',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/9.jpg',
    alt: 'MasterTech project 9',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/10.jpg',
    alt: 'MasterTech project 10',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/11.jpg',
    alt: 'MasterTech project 11',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/12.jpg',
    alt: 'MasterTech project 12',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/13.jpg',
    alt: 'MasterTech project 13',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/14.jpg',
    alt: 'MasterTech project 14',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/15.jpg',
    alt: 'MasterTech project 15',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/16.jpg',
    alt: 'MasterTech project 16',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/17.jpg',
    alt: 'MasterTech project 17',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/18.jpg',
    alt: 'MasterTech project 18',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/19.jpg',
    alt: 'MasterTech project 19',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/20.jpg',
    alt: 'MasterTech project 20',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/21.jpg',
    alt: 'MasterTech project 21',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
  {
    src: '/images/our-work/22.jpg',
    alt: 'MasterTech project 22',
    width: 1920,
    height: 1080,
    category: 'setup',
  },
]

