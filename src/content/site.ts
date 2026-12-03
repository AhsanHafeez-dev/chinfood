export type Bilingual = { en: string; zh: string };

export const RESTAURANT = {
  name: "Ember & Jade",
  nameZh: "焰玉",
  // Working title for a contemporary Chinoiserie house; swap per real brand.
  tagline: { en: "Fire. Craft. Ritual.", zh: "火 · 工 · 礼" } as Bilingual,
  subtitle: {
    en: "Cantonese technique. Open fire. A room built for lingering.",
    zh: "粤式火功 · 明火慢煮 · 宜久坐之席",
  } as Bilingual,
  description:
    "Ember & Jade — a reservation-led house for Cantonese-rooted fine dining, open-fire cooking, and a room built for lingering. Chef-driven tasting menus, yum cha, and private dining.",
  foundedYear: 2019,
  chef: {
    name: "Chef Lin Wei",
    nameZh: "林巍",
    title: "Chef & Founder",
    note: {
      en: "Trained in Guangzhou kitchens and Michelin kitchens abroad, Chef Lin builds each dish around a single act of heat — the live wok, the ember bed, the steam basket. Nothing is rushed; nothing is hidden.",
      zh: "林巍师出广州，游历各地米其林厨房，以一念之火成一道菜——明火爆炒、火焰烘烤、清汽蒸送。不急不缓，无所遮掩。",
    } as Bilingual,
    pullquote: {
      en: "Craft is not decoration. It is the memory of fire, kept honest.",
      zh: "火候不是装饰，是对火的诚实记忆。",
    } as Bilingual,
  },
  philosophy: {
    kicker: { en: "The Philosophy", zh: "理念" } as Bilingual,
    heading: { en: "Craft, kept simple.", zh: "以简驭工" } as Bilingual,
    body: {
      en: "We let the ingredient speak and the flame answer. Seasonal produce, hand-made wrappers, house broth simmered through the night. Our kitchen works in real time; you taste the moment it was made.",
      zh: "让食材自言，以火作答。时令之鲜、手作包皮、通宵慢炖的汤底——厨房以实时之速运转，你尝到的，正是方才烹成的那一刻。",
    } as Bilingual,
  },
  // Location (fictional restaurant; real map point for ambience)
  address: {
    street: "128 Lantern Lane",
    neighborhood: "Old Chinatown",
    city: "San Francisco",
    region: "CA",
    postalCode: "94108",
    country: "US",
    label: { en: "Chinatown, San Francisco", zh: "三藩市唐人街" } as Bilingual,
  },
  geo: { lat: 37.7941, lng: -122.4078 },
  phone: "+1 (415) 555-0188",
  phoneHref: "tel:+14155550188",
  email: "reservations@emberandjade.com",
  website: "https://emberandjade.com",
  reserveUrl: "https://reservations.emberandjade.com",
  reservePath: "/reserve",
  hours: [
    { day: "Monday", zh: "周一", hours: "5:30 PM – 10:00 PM", closed: false },
    { day: "Tuesday", zh: "周二", hours: "5:30 PM – 10:00 PM", closed: false },
    { day: "Wednesday", zh: "周三", hours: "5:30 PM – 10:00 PM", closed: false },
    { day: "Thursday", zh: "周四", hours: "5:30 PM – 10:30 PM", closed: false },
    { day: "Friday", zh: "周五", hours: "5:30 PM – 11:00 PM", closed: false },
    { day: "Saturday", zh: "周六", hours: "5:00 PM – 11:00 PM", closed: false },
    { day: "Sunday", zh: "周日", hours: "4:30 PM – 9:00 PM", closed: false },
  ],
  // Yum cha service
  yumCha: { en: "Yum Cha 5:00 – 6:30 PM daily", zh: "每日午茶 17:00–18:30" } as Bilingual,
  social: {
    instagram: "https://instagram.com/emberandjade",
    facebook: "https://facebook.com/emberandjade",
    xiaohongshu: "https://xiaohongshu.com/emberandjade",
  },
  privateDining: {
    kicker: { en: "Private Dining & Events", zh: "私宴 · 包厢" } as Bilingual,
    heading: { en: "A room of your own.", zh: "专属一室" } as Bilingual,
    body: {
      en: "The Golden Hall seats twenty beneath a carved ceiling; the Chef's Table seats eight at the heart of the wok; and the entire house can be yours. Bespoke menus, live fire, and service that disappears.",
      zh: "金厅可席二十，梁架雕花；主厨台八席，环绕明火；整宅亦可包场。定制菜单、真火现烹、无痕服务。",
    } as Bilingual,
    options: [
      {
        title: { en: "Chef's Table", zh: "主厨台" } as Bilingual,
        detail: { en: "Eight seats. Watch every course come off the open fire.", zh: "八席。亲睹每道菜由明火烹成。" } as Bilingual,
      },
      {
        title: { en: "Golden Hall", zh: "金厅" } as Bilingual,
        detail: { en: "A carved, candle-lit room for private dinners up to twenty.", zh: "雕花烛光厅，可容二十人私宴。" } as Bilingual,
      },
      {
        title: { en: "Full Buyout", zh: "包场" } as Bilingual,
        detail: { en: "The entire house. Banquet, wedding, or corporate evening.", zh: "整宅包场。宴会、婚礼、企业晚宴。" } as Bilingual,
      },
    ],
    inquiryEmail: "events@emberandjade.com",
  },
  accolades: [
    { kicker: { en: "Press", zh: "媒体" } as Bilingual, text: { en: "“The city's most atmospheric Cantonese table.”", zh: "“全城氛围最佳的粤菜餐桌。”" } as Bilingual, source: "The Evening Review", year: "2024" },
    { kicker: { en: "Press", zh: "媒体" } as Bilingual, text: { en: "“Fire, handled with restraint. Extraordinary.”", zh: "“火候克制，非凡。”" } as Bilingual, source: "Harbor Times", year: "2023" },
    { kicker: { en: "Award", zh: "荣誉" } as Bilingual, text: { en: "“Best Fine-Dining Chinoiserie — Regional.”", zh: "“地区最佳精致中式餐饮。”" } as Bilingual, source: "Culinary Standard", year: "2023" },
    { kicker: { en: "Mention", zh: "提及" } as Bilingual, text: { en: "“A chef's table worth the reservation.”", zh: "“值得预约的主厨台。”" } as Bilingual, source: "Tables & Taste", year: "2024" },
  ],
} as const;

export const NAV_LINKS: Array<{ href: string; label: Bilingual }> = [
  { href: "#philosophy", label: { en: "Philosophy", zh: "理念" } },
  { href: "#dishes", label: { en: "Signature", zh: "精选" } },
  { href: "#menu", label: { en: "Menu", zh: "菜单" } },
  { href: "#room", label: { en: "The Room", zh: "环境" } },
  { href: "#private", label: { en: "Private Dining", zh: "私宴" } },
  { href: "#visit", label: { en: "Visit", zh: "到店" } },
];

export const GALLERY_ITEMS: Array<{
  art: string;
  caption: Bilingual;
  span?: "wide" | "tall";
}> = [
  { art: "art-room", caption: { en: "The Golden Hall", zh: "金厅" }, span: "wide" },
  { art: "art-wok", caption: { en: "The open wok", zh: "明火镬" } },
  { art: "art-lacquer", caption: { en: "Lacquer & candle", zh: "漆光烛影" } },
  { art: "art-steam", caption: { en: "Steam rising", zh: "清汽升腾" } },
  { art: "art-ember", caption: { en: "Ember bed", zh: "炭火之床" } },
  { art: "art-jade", caption: { en: "Private room", zh: "私宴包厢" }, span: "wide" },
  { art: "art-room", caption: { en: "Courtyard screen", zh: "园林屏风" } },
  { art: "art-wok", caption: { en: "Hand-at-work", zh: "手作之间" } },
];

export const SIGNATURE_DISHES: Array<{
  name: Bilingual;
  poetic: Bilingual;
  art: string;
  detail: string;
}> = [
  {
    name: { en: "Imperial Har Gow", zh: "御膳虾饺" },
    poetic: { en: "Translucent silk over sweet tiger prawn.", zh: "透薄皮囊，裹鲜甜虎虾。" },
    art: "art-ember",
    detail: "Hand-pleated, springing open in the steamer.",
  },
  {
    name: { en: "Wok-Charred Peking Duck", zh: "烈焰北京烤鸭" },
    poetic: { en: "Skin crackled, meat molten; pancakes warmed by the coals.", zh: "皮酥肉嫩，炭火烤制；饼皮焙香。" },
    art: "art-wok",
    detail: "Served whole, carved at the table with hoisin and scallion.",
  },
  {
    name: { en: "Braised Cantonese Hairy Crab", zh: "清蒸粤式大闸蟹" },
    poetic: { en: "Crab in its own sweet tide, one touch of chili oil.", zh: "蟹香自现，一滴辣子油。" },
    art: "art-steam",
    detail: "Whole hairy crab, steamed, finished with fermented black bean.",
  },
  {
    name: { en: "Mapo Tofu, Ember Style", zh: "麻辣鲜烫麻婆豆腐" },
    poetic: { en: "Silken tofu under numbing pepper, riding a broth of chili.", zh: "嫩豆腐，麻辣油乳，辣汁翻滚。" },
    art: "art-lacquer",
    detail: "Sichuan pepper, fermented bean, ground pork, finished in the wok.",
  },
];
