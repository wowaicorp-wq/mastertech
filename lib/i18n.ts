import type { PortfolioCategory } from './portfolio'

export const locales = ['uz', 'en', 'ru'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'uz'

export type ServiceKey = 'runpadPro' | 'runpadShell' | 'serverSystems' | 'customThemes'

type ServiceCopy = {
  name: string
  tagline: string
  price: string
  priceNote?: string
  details: string[]
  galleryTitle: string
}

export type Dictionary = {
  nav: { services: string; work: string; bonus: string; contact: string; menu: string; language: string }
  hero: {
    eyebrow: string
    title: string
    statText: string
    statExplain: string
    legendOurs: string
    legendOthers: string
    clubLabel: string
    ctaPrimary: string
    ctaSecondary: string
    location: string
  }
  services: {
    eyebrow: string
    title: string
    subtitle: string
    includedLabel: string
    includedNote: string
    open: string
    close: string
    order: string
    items: Record<ServiceKey, ServiceCopy>
  }
  bonus: {
    eyebrow: string
    title: string
    text: string
    free: string
    galleryTitle: string
  }
  work: {
    eyebrow: string
    title: string
    subtitle: string
    text: string
    awaiting: string
    filterLabel: string
    categories: Record<'all' | PortfolioCategory, string>
  }
  gallery: {
    awaiting: string
    open: string
    close: string
    prev: string
    next: string
    of: string
  }
  contact: {
    eyebrow: string
    title: string
    subtitle: string
    phone: string
    telegram: string
    call: string
    write: string
  }
  footer: { rights: string; location: string }
}

export const dictionaries: Record<Locale, Dictionary> = {
  uz: {
    nav: {
      services: 'Xizmatlar',
      work: 'Ishlarimiz',
      bonus: 'Bonus',
      contact: 'Aloqa',
      menu: 'Menyu',
      language: 'Tilni tanlang',
    },
    hero: {
      eyebrow: 'Game klublar uchun texnologiyalar',
      title: 'Game klublar uchun ishonchli tizimlar va betakror dizayn',
      statText: 'Namangandagi game klublarning 60% bizning tizimlarimizdan foydalanadi.',
      statExplain: 'Har 10 ta game klubdan 6 tasi.',
      legendOurs: 'MasterTech tizimida',
      legendOthers: 'Boshqa klublar',
      clubLabel: 'Klub',
      ctaPrimary: "Xizmatlarni ko'rish",
      ctaSecondary: 'Telegramda yozish',
      location: "Namangan, O'zbekiston",
    },
    services: {
      eyebrow: 'Xizmatlar va narxlar',
      title: 'Klubingiz uchun kerakli hamma narsa',
      subtitle:
        "Batafsil ma'lumot, rasmlar va buyurtma tugmasini ko'rish uchun xizmatni bosing.",
      includedLabel: 'Tarkibida',
      includedNote:
        "Club Timer va GameClass Runpad Pro hamda Runpad Shell tarkibiga kiradi — alohida xizmat emas.",
      open: 'Batafsil',
      close: 'Yopish',
      order: 'Buyurtma berish',
      items: {
        runpadPro: {
          name: 'Runpad Pro',
          tagline: 'Game klubni boshqarish tizimi',
          price: '$10',
          details: [
            'Game klubni boshqarish uchun to‘liq tizim.',
            'Club Timer tizim tarkibida — alohida to‘lov yo‘q.',
            'GameClass tizim tarkibida.',
          ],
          galleryTitle: 'Runpad Pro mavzulari',
        },
        runpadShell: {
          name: 'Runpad Shell 6.95',
          tagline: 'Mijoz kompyuterlari uchun klub qobig‘i',
          price: '100 000 UZS',
          details: [
            'Mijoz tomonidagi game klub qobiq (shell) tizimi.',
            'Club Timer tizim tarkibida — alohida to‘lov yo‘q.',
            'GameClass tizim tarkibida.',
          ],
          galleryTitle: 'Runpad Shell 6.95 skrinshotlari',
        },
        serverSystems: {
          name: 'Server tizimlari',
          tagline: 'Klub serverini professional o‘rnatish',
          price: '$15',
          details: [
            'Game klub serverini professional o‘rnatish.',
            'Server tizimini to‘liq sozlash.',
          ],
          galleryTitle: 'Haqiqiy server tizimlari skrinshotlari',
        },
        customThemes: {
          name: 'Maxsus Runpad mavzulari',
          tagline: 'Har bir klub uchun betakror dizayn',
          price: 'Kelishiladi',
          priceNote: 'Narx uchun bog‘laning',
          details: [
            'Har bir mijozning xohishiga ko‘ra Runpad Pro mavzusini yaratamiz.',
            'Maxsus ranglar, fonlar va logotiplar.',
            'Har bir game klub uchun noyob dizayn.',
          ],
          galleryTitle: 'Mavzu namunalari',
        },
      },
    },
    bonus: {
      eyebrow: 'Bepul bonus',
      title: 'Har bir klubga shaxsiy stop.bmp',
      text: 'Har bir game klubga bepul: mijozning xohishiga ko‘ra kompyuter qulf ekrani uchun shaxsiy rasm (stop.bmp) tayyorlaymiz.',
      free: 'Bepul',
      galleryTitle: 'stop.bmp namunalari',
    },
    work: {
      eyebrow: 'MasterTech qilgan ishlar',
      title: 'MasterTech — Bizning ishlar',
      subtitle: 'Haqiqiy loyihalar. Professional yechimlar.',
      text: "Game klublar uchun yakunlangan loyihalarimiz: klub jihozlash, Runpad sozlamalari, maxsus temalar, server tizimlari va boshqa ishlar.",
      awaiting: 'Loyiha rasmi tez orada',
      filterLabel: "Loyihalarni turkum bo'yicha saralash",
      categories: { all: 'Barchasi', setup: 'Klub jihozlash', runpad: 'Runpad', themes: 'Maxsus temalar', servers: 'Server tizimlari', other: 'Boshqa' },
    },
    gallery: {
      awaiting: 'Skrinshot tez orada',
      open: 'Rasmni kattalashtirish',
      close: 'Yopish',
      prev: 'Oldingi rasm',
      next: 'Keyingi rasm',
      of: '/',
    },
    contact: {
      eyebrow: 'Aloqa',
      title: 'Klubingizni biz bilan yangilang',
      subtitle:
        'Savolingiz bormi yoki buyurtma bermoqchimisiz? Qo‘ng‘iroq qiling yoki Telegramda yozing.',
      phone: 'Telefon',
      telegram: 'Telegram',
      call: 'Qo‘ng‘iroq qilish',
      write: 'Telegramda yozish',
    },
    footer: { rights: 'Barcha huquqlar himoyalangan.', location: "Namangan, O'zbekiston" },
  },
  en: {
    nav: {
      services: 'Services',
      work: 'Our Work',
      bonus: 'Bonus',
      contact: 'Contact',
      menu: 'Menu',
      language: 'Choose language',
    },
    hero: {
      eyebrow: 'Technology for gaming clubs',
      title: 'Reliable systems and distinctive design for gaming clubs',
      statText: '60% of gaming clubs in Namangan use our systems.',
      statExplain: '6 out of every 10 gaming clubs.',
      legendOurs: 'Running MasterTech',
      legendOthers: 'Other clubs',
      clubLabel: 'Club',
      ctaPrimary: 'View services',
      ctaSecondary: 'Contact on Telegram',
      location: 'Namangan, Uzbekistan',
    },
    services: {
      eyebrow: 'Services & pricing',
      title: 'Everything your club needs',
      subtitle: 'Select a service to see its details, screenshots and order button.',
      includedLabel: 'Included',
      includedNote:
        'Club Timer and GameClass are included with Runpad Pro and Runpad Shell — not separate services.',
      open: 'Details',
      close: 'Close',
      order: 'Order now',
      items: {
        runpadPro: {
          name: 'Runpad Pro',
          tagline: 'Gaming club management system',
          price: '$10',
          details: [
            'A complete system for managing your gaming club.',
            'Club Timer is included — no extra charge.',
            'GameClass is included.',
          ],
          galleryTitle: 'Runpad Pro themes',
        },
        runpadShell: {
          name: 'Runpad Shell 6.95',
          tagline: 'Client-side shell for club computers',
          price: '100,000 UZS',
          details: [
            'Client-side gaming club shell system.',
            'Club Timer is included — no extra charge.',
            'GameClass is included.',
          ],
          galleryTitle: 'Runpad Shell 6.95 screenshots',
        },
        serverSystems: {
          name: 'Server Systems',
          tagline: 'Professional club server setup',
          price: '$15',
          details: [
            'Professional gaming club server setup.',
            'Complete server system configuration.',
          ],
          galleryTitle: 'Real server system screenshots',
        },
        customThemes: {
          name: 'Custom Runpad Themes',
          tagline: 'A unique design for every club',
          price: 'Contact us',
          priceNote: 'Priced per project',
          details: [
            'We create Runpad Pro themes based on each client’s preferences.',
            'Custom colors, backgrounds and logos.',
            'A unique design for every individual gaming club.',
          ],
          galleryTitle: 'Theme examples',
        },
      },
    },
    bonus: {
      eyebrow: 'Free bonus',
      title: 'A custom stop.bmp for every club',
      text: 'Every gaming club gets it free: we design a personalized computer lock-screen image (stop.bmp) according to your preferences.',
      free: 'Free',
      galleryTitle: 'stop.bmp examples',
    },
    work: {
      eyebrow: 'Our Work',
      title: 'MasterTech — Our Work',
      subtitle: 'Real projects. Professional solutions.',
      text: 'Completed projects for gaming clubs: full club setups, Runpad configurations, custom themes, server systems and more.',
      awaiting: 'Project photo coming soon',
      filterLabel: 'Filter projects by category',
      categories: { all: 'All', setup: 'Club setups', runpad: 'Runpad', themes: 'Custom themes', servers: 'Server systems', other: 'Other' },
    },
    gallery: {
      awaiting: 'Screenshot coming soon',
      open: 'Enlarge image',
      close: 'Close',
      prev: 'Previous image',
      next: 'Next image',
      of: '/',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Upgrade your club with us',
      subtitle: 'Have a question or ready to order? Give us a call or message us on Telegram.',
      phone: 'Phone',
      telegram: 'Telegram',
      call: 'Call us',
      write: 'Contact on Telegram',
    },
    footer: { rights: 'All rights reserved.', location: 'Namangan, Uzbekistan' },
  },
  ru: {
    nav: {
      services: 'Услуги',
      work: 'Наши работы',
      bonus: 'Бонус',
      contact: 'Контакты',
      menu: 'Меню',
      language: 'Выберите язык',
    },
    hero: {
      eyebrow: 'Технологии для игровых клубов',
      title: 'Надёжные системы и уникальный дизайн для игровых клубов',
      statText: '60% игровых клубов Намангана используют наши системы.',
      statExplain: '6 из каждых 10 игровых клубов.',
      legendOurs: 'На системах MasterTech',
      legendOthers: 'Другие клубы',
      clubLabel: 'Клуб',
      ctaPrimary: 'Смотреть услуги',
      ctaSecondary: 'Написать в Telegram',
      location: 'Наманган, Узбекистан',
    },
    services: {
      eyebrow: 'Услуги и цены',
      title: 'Всё, что нужно вашему клубу',
      subtitle: 'Нажмите на услугу, чтобы увидеть подробности, скриншоты и кнопку заказа.',
      includedLabel: 'Входит',
      includedNote:
        'Club Timer и GameClass входят в Runpad Pro и Runpad Shell — это не отдельные услуги.',
      open: 'Подробнее',
      close: 'Свернуть',
      order: 'Заказать',
      items: {
        runpadPro: {
          name: 'Runpad Pro',
          tagline: 'Система управления игровым клубом',
          price: '$10',
          details: [
            'Полноценная система для управления игровым клубом.',
            'Club Timer входит в комплект — без доплаты.',
            'GameClass входит в комплект.',
          ],
          galleryTitle: 'Темы Runpad Pro',
        },
        runpadShell: {
          name: 'Runpad Shell 6.95',
          tagline: 'Клиентская оболочка для компьютеров клуба',
          price: '100 000 UZS',
          details: [
            'Клиентская оболочка (shell) для игрового клуба.',
            'Club Timer входит в комплект — без доплаты.',
            'GameClass входит в комплект.',
          ],
          galleryTitle: 'Скриншоты Runpad Shell 6.95',
        },
        serverSystems: {
          name: 'Серверные системы',
          tagline: 'Профессиональная настройка сервера клуба',
          price: '$15',
          details: [
            'Профессиональная установка сервера игрового клуба.',
            'Полная настройка серверной системы.',
          ],
          galleryTitle: 'Реальные скриншоты серверных систем',
        },
        customThemes: {
          name: 'Индивидуальные темы Runpad',
          tagline: 'Уникальный дизайн для каждого клуба',
          price: 'Договорная',
          priceNote: 'Свяжитесь с нами',
          details: [
            'Создаём темы Runpad Pro по пожеланиям каждого клиента.',
            'Индивидуальные цвета, фоны и логотипы.',
            'Уникальный дизайн для каждого игрового клуба.',
          ],
          galleryTitle: 'Примеры тем',
        },
      },
    },
    bonus: {
      eyebrow: 'Бесплатный бонус',
      title: 'Индивидуальный stop.bmp для каждого клуба',
      text: 'Каждый игровой клуб получает бесплатно: мы создаём персональное изображение экрана блокировки компьютера (stop.bmp) по вашим пожеланиям.',
      free: 'Бесплатно',
      galleryTitle: 'Примеры stop.bmp',
    },
    work: {
      eyebrow: 'Наши работы',
      title: 'MasterTech — Наши работы',
      subtitle: 'Реальные проекты. Профессиональные решения.',
      text: 'Завершённые проекты для игровых клубов: оснащение клубов, настройка Runpad, кастомные темы, серверные системы и многое другое.',
      awaiting: 'Фото проекта скоро появится',
      filterLabel: 'Фильтр проектов по категории',
      categories: { all: 'Все', setup: 'Оснащение клубов', runpad: 'Runpad', themes: 'Кастомные темы', servers: 'Серверные системы', other: 'Другое' },
    },
    gallery: {
      awaiting: 'Скриншот скоро появится',
      open: 'Увеличить изображение',
      close: 'Закрыть',
      prev: 'Предыдущее изображение',
      next: 'Следующее изображение',
      of: '/',
    },
    contact: {
      eyebrow: 'Контакты',
      title: 'Обновите свой клуб вместе с нами',
      subtitle: 'Есть вопрос или готовы сделать заказ? Позвоните нам или напишите в Telegram.',
      phone: 'Телефон',
      telegram: 'Telegram',
      call: 'Позвонить',
      write: 'Написать в Telegram',
    },
    footer: { rights: 'Все права защищены.', location: 'Наманган, Узбекистан' },
  },
}
