import type { cocktails, cocktailIngredients } from "../../schema";

type DemoCocktail = Pick<
  typeof cocktails.$inferInsert,
  "slug" | "name" | "imageUrl" | "glass" | "method"
> & {
  tags: string[];
  ingredients: [
    name: string,
    amount: number,
    unit?: NonNullable<typeof cocktailIngredients.$inferInsert.unit>,
  ][];
};

export const demoCocktails: DemoCocktail[] = [
  {
    slug: "aviation",
    name: "Авиация",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Джин", 45],
      ["Ликёр мараскино", 15],
      ["Лимонный сок", 20],
      ["Фиалковый ликёр", 5],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/trbplb1606855233.jpg",
  },
  {
    slug: "americano",
    name: "Американо",
    glass: "highball",
    method: "build",
    tags: ["classic", "long"],
    ingredients: [
      ["Кампари", 30],
      ["Красный сладкий вермут", 30],
      ["Газированная вода", 60],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/709s6m1613655124.jpg",
  },
  {
    slug: "alexander",
    name: "Александр",
    glass: "coupe",
    method: "shake",
    tags: ["classic"],
    ingredients: [
      ["Джин", 30],
      ["Тёмный какао-ликёр", 25],
      ["Сливки", 30],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/0clus51606772388.jpg",
  },
  {
    slug: "algonquin",
    name: "Алгонкин",
    glass: "coupe",
    method: "shake",
    tags: ["classic"],
    ingredients: [
      ["Ржаной виски", 45],
      ["Сухой вермут", 20],
      ["Ананасовый сок", 25],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/uwryxx1483387873.jpg",
  },
  {
    slug: "affinity",
    name: "Аффинити",
    glass: "coupe",
    method: "stir",
    tags: ["classic"],
    ingredients: [
      ["Скотч", 35],
      ["Красный сладкий вермут", 20],
      ["Сухой вермут", 20],
      ["Биттер Ангостура", 2, "dash"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/wzdtnn1582477684.jpg",
  },
  {
    slug: "applecar",
    name: "Эплкар",
    glass: "coupe",
    method: "shake",
    tags: ["sour"],
    ingredients: [
      ["Кальвадос", 45],
      ["Апельсиновый ликёр", 20],
      ["Лимонный сок", 20],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/sbffau1504389764.jpg",
  },
  {
    slug: "addington",
    name: "Аддингтон",
    glass: "highball",
    method: "build",
    tags: ["long"],
    ingredients: [
      ["Красный сладкий вермут", 30],
      ["Сухой вермут", 30],
      ["Газированная вода", 60],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/ib0b7g1504818925.jpg",
  },
  {
    slug: "afterglow",
    name: "Послесвечение",
    glass: "highball",
    method: "build",
    tags: ["non-alcoholic", "long"],
    ingredients: [
      ["Апельсиновый сок", 70],
      ["Ананасовый сок", 70],
      ["Гренадин", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/vuquyv1468876052.jpg",
  },
  {
    slug: "bellini",
    name: "Беллини",
    glass: "flute",
    method: "build",
    tags: ["classic"],
    ingredients: [
      ["Персиковое пюре", 45],
      ["Просекко", 90],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/eaag491504367543.jpg",
  },
  {
    slug: "bramble",
    name: "Брэмбл",
    glass: "rocks",
    method: "shake",
    tags: ["sour"],
    ingredients: [
      ["Джин", 45],
      ["Лимонный сок", 20],
      ["Сахарный сироп", 15],
      ["Ежевичный ликёр", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/twtbh51630406392.jpg",
  },
  {
    slug: "bijou",
    name: "Бижу",
    glass: "coupe",
    method: "stir",
    tags: ["classic"],
    ingredients: [
      ["Джин", 30],
      ["Красный сладкий вермут", 30],
      ["Зелёный шартрез", 25],
      ["Апельсиновый биттер", 2, "dash"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/rysb3r1513706985.jpg",
  },
  {
    slug: "brooklyn",
    name: "Бруклин",
    glass: "coupe",
    method: "stir",
    tags: ["classic"],
    ingredients: [
      ["Ржаной виски", 50],
      ["Сухой вермут", 20],
      ["Ликёр мараскино", 10],
      ["Амаро", 5],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/ojsezf1582477277.jpg",
  },
  {
    slug: "boston-sour",
    name: "Бостон сауэр",
    glass: "coupe",
    method: "shake",
    tags: ["sour"],
    ingredients: [
      ["Бурбон", 50],
      ["Лимонный сок", 25],
      ["Сахарный сироп", 20],
      ["Яичный белок", 20],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/kxlgbi1504366100.jpg",
  },
  {
    slug: "bahama-mama",
    name: "Багама мама",
    glass: "highball",
    method: "shake",
    tags: ["long"],
    ingredients: [
      ["Тёмный ром", 35],
      ["Кокосовый ром", 20],
      ["Ананасовый сок", 60],
      ["Апельсиновый сок", 40],
      ["Сок лайма", 15],
      ["Гренадин", 10],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/tyb4a41515793339.jpg",
  },
  {
    slug: "bora-bora",
    name: "Бора-Бора",
    glass: "highball",
    method: "shake",
    tags: ["non-alcoholic", "long"],
    ingredients: [
      ["Ананасовый сок", 90],
      ["Сок маракуйи", 50],
      ["Лимонный сок", 15],
      ["Гренадин", 10],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/xwuqvw1473201811.jpg",
  },
  {
    slug: "caipirinha",
    name: "Кайпиринья",
    glass: "rocks",
    method: "build",
    tags: ["classic", "sour"],
    ingredients: [
      ["Кашаса", 55],
      ["Лайм", 1, "piece"],
      ["Сахарный сироп", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/jgvn7p1582484435.jpg",
  },
  {
    slug: "cuba-libre",
    name: "Куба либре",
    glass: "highball",
    method: "build",
    tags: ["classic", "long"],
    ingredients: [
      ["Светлый ром", 50],
      ["Сок лайма", 10],
      ["Кола", 120],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/wmkbfj1606853905.jpg",
  },
  {
    slug: "clover-club",
    name: "Кловер клаб",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Джин", 45],
      ["Лимонный сок", 20],
      ["Малиновый сироп", 15],
      ["Яичный белок", 20],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/t0aja61504348715.jpg",
  },
  {
    slug: "cosmopolitan",
    name: "Космополитен",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Водка", 40],
      ["Апельсиновый ликёр", 20],
      ["Клюквенный сок", 30],
      ["Сок лайма", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/kpsajh1504368362.jpg",
  },
  {
    slug: "casino",
    name: "Казино",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Джин", 45],
      ["Ликёр мараскино", 12],
      ["Лимонный сок", 15],
      ["Апельсиновый биттер", 2, "dash"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/1mvjxg1504348579.jpg",
  },
  {
    slug: "chicago-fizz",
    name: "Чикаго физз",
    glass: "highball",
    method: "shake",
    tags: ["long", "sour"],
    ingredients: [
      ["Тёмный ром", 35],
      ["Красный портвейн", 25],
      ["Лимонный сок", 20],
      ["Сахарный сироп", 15],
      ["Яичный белок", 15],
      ["Газированная вода", 60],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/qwvwqr1441207763.jpg",
  },
  {
    slug: "daiquiri",
    name: "Дайкири",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Светлый ром", 55],
      ["Сок лайма", 25],
      ["Сахарный сироп", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/mrz9091589574515.jpg",
  },
  {
    slug: "dry-martini",
    name: "Сухой мартини",
    glass: "coupe",
    method: "stir",
    tags: ["classic"],
    ingredients: [
      ["Джин", 60],
      ["Сухой вермут", 10],
      ["Оливка", 1, "piece"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/6ck9yi1589574317.jpg",
  },
  {
    slug: "dirty-martini",
    name: "Грязный мартини",
    glass: "coupe",
    method: "stir",
    tags: ["classic"],
    ingredients: [
      ["Джин", 55],
      ["Сухой вермут", 15],
      ["Оливковый рассол", 10],
      ["Оливка", 2, "piece"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/vcyvpq1485083300.jpg",
  },
  {
    slug: "dark-and-stormy",
    name: "Дарк энд сторми",
    glass: "highball",
    method: "build",
    tags: ["classic", "long"],
    ingredients: [
      ["Тёмный ром", 55],
      ["Имбирное пиво", 120],
      ["Сок лайма", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/t1tn0s1504374905.jpg",
  },
  {
    slug: "death-in-the-afternoon",
    name: "Смерть после полудня",
    glass: "flute",
    method: "build",
    tags: ["classic"],
    ingredients: [
      ["Абсент", 25],
      ["Брют", 100],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/y7s3rh1598719574.jpg",
  },
  {
    slug: "espresso-martini",
    name: "Эспрессо мартини",
    glass: "coupe",
    method: "shake",
    tags: ["classic"],
    ingredients: [
      ["Водка", 45],
      ["Кофейный ликёр", 25],
      ["Эспрессо", 30],
      ["Сахарный сироп", 5],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/n0sx531504372951.jpg",
  },
  {
    slug: "french-75",
    name: "Френч 75",
    glass: "flute",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Джин", 30],
      ["Лимонный сок", 15],
      ["Сахарный сироп", 12],
      ["Брют", 65],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/hrxfbl1606773109.jpg",
  },
  {
    slug: "french-martini",
    name: "Французский мартини",
    glass: "coupe",
    method: "shake",
    tags: ["classic"],
    ingredients: [
      ["Водка", 45],
      ["Малиновый ликёр", 15],
      ["Ананасовый сок", 45],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/clth721504373134.jpg",
  },
  {
    slug: "french-connection",
    name: "Французский связной",
    glass: "rocks",
    method: "build",
    tags: ["classic"],
    ingredients: [
      ["Коньяк", 40],
      ["Амаретто", 30],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/zaqa381504368758.jpg",
  },
  {
    slug: "frose",
    name: "Фрозе",
    glass: "goblet",
    method: "blend",
    tags: [],
    ingredients: [
      ["Розовое вино", 100],
      ["Клубничное пюре", 40],
      ["Лимонный сок", 10],
      ["Сахарный сироп", 10],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/b4cadp1619695347.jpg",
  },
  {
    slug: "gimlet",
    name: "Гимлет",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Джин", 55],
      ["Сок лайма", 20],
      ["Сахарный сироп", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/3xgldt1513707271.jpg",
  },
  {
    slug: "gin-fizz",
    name: "Джин физз",
    glass: "highball",
    method: "shake",
    tags: ["classic", "long", "sour"],
    ingredients: [
      ["Джин", 45],
      ["Лимонный сок", 25],
      ["Сахарный сироп", 15],
      ["Газированная вода", 80],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/drtihp1606768397.jpg",
  },
  {
    slug: "gin-sour",
    name: "Джин сауэр",
    glass: "coupe",
    method: "shake",
    tags: ["sour"],
    ingredients: [
      ["Джин", 50],
      ["Лимонный сок", 25],
      ["Сахарный сироп", 18],
      ["Яичный белок", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/noxp7e1606769224.jpg",
  },
  {
    slug: "gin-tonic",
    name: "Джин-тоник",
    glass: "highball",
    method: "build",
    tags: ["classic", "long"],
    ingredients: [
      ["Джин", 45],
      ["Тоник", 130],
      ["Лайм", 0.25, "piece"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/qcgz0t1643821443.jpg",
  },
  {
    slug: "godfather",
    name: "Крёстный отец",
    glass: "rocks",
    method: "build",
    tags: ["classic"],
    ingredients: [
      ["Скотч", 50],
      ["Амаретто", 20],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/e5zgao1582582378.jpg",
  },
  {
    slug: "godmother",
    name: "Крёстная мать",
    glass: "rocks",
    method: "build",
    tags: ["classic"],
    ingredients: [
      ["Водка", 50],
      ["Амаретто", 20],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/quksqg1582582597.jpg",
  },
  {
    slug: "greyhound",
    name: "Грейхаунд",
    glass: "highball",
    method: "build",
    tags: ["long"],
    ingredients: [
      ["Водка", 45],
      ["Грейпфрутовый сок", 120],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/g5upn41513706732.jpg",
  },
  {
    slug: "grasshopper",
    name: "Кузнечик",
    glass: "coupe",
    method: "shake",
    tags: ["classic"],
    ingredients: [
      ["Зелёный мятный ликёр", 25],
      ["Белый какао-ликёр", 25],
      ["Сливки", 35],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/aqm9el1504369613.jpg",
  },
  {
    slug: "gin-rickey",
    name: "Джин рики",
    glass: "highball",
    method: "build",
    tags: ["long", "sour"],
    ingredients: [
      ["Джин", 50],
      ["Сок лайма", 20],
      ["Газированная вода", 100],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/s00d6f1504883945.jpg",
  },
  {
    slug: "honey-bee",
    name: "Медовая пчела",
    glass: "coupe",
    method: "shake",
    tags: ["sour"],
    ingredients: [
      ["Светлый ром", 50],
      ["Лимонный сок", 22],
      ["Медовый сироп", 18],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/vu8l7t1582475673.jpg",
  },
  {
    slug: "hot-toddy",
    name: "Хот тодди",
    glass: "mug",
    method: "build",
    tags: ["classic"],
    ingredients: [
      ["Бурбон", 45],
      ["Горячая вода", 110],
      ["Лимонный сок", 15],
      ["Медовый сироп", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/ggx0lv1613942306.jpg",
  },
  {
    slug: "horses-neck",
    name: "Лошадиная шея",
    glass: "highball",
    method: "build",
    tags: ["long"],
    ingredients: [
      ["Коньяк", 45],
      ["Имбирный эль", 120],
      ["Биттер Ангостура", 2, "dash"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/006k4e1504370092.jpg",
  },
  {
    slug: "harvey-wallbanger",
    name: "Харви Уолбэнгер",
    glass: "highball",
    method: "build",
    tags: ["classic", "long"],
    ingredients: [
      ["Водка", 45],
      ["Апельсиновый сок", 110],
      ["Гальяно", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/7os4gs1606854357.jpg",
  },
  {
    slug: "hemingway-special",
    name: "Дайкири Хемингуэя",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Светлый ром", 55],
      ["Грейпфрутовый сок", 30],
      ["Ликёр мараскино", 15],
      ["Сок лайма", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/jfcvps1504369888.jpg",
  },
  {
    slug: "irish-coffee",
    name: "Ирландский кофе",
    glass: "goblet",
    method: "build",
    tags: ["classic"],
    ingredients: [
      ["Ирландский виски", 40],
      ["Чёрный кофе", 100],
      ["Сахарный сироп", 12],
      ["Сливки", 25],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/sywsqw1439906999.jpg",
  },
  {
    slug: "jack-rose",
    name: "Джек Роуз",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Эпплджек", 50],
      ["Лимонный сок", 22],
      ["Гренадин", 12],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/uuqqrv1439907068.jpg",
  },
  {
    slug: "john-collins",
    name: "Джон Коллинз",
    glass: "highball",
    method: "build",
    tags: ["long", "sour"],
    ingredients: [
      ["Бурбон", 50],
      ["Лимонный сок", 22],
      ["Сахарный сироп", 15],
      ["Газированная вода", 85],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/0t4bv71606854479.jpg",
  },
  {
    slug: "kir",
    name: "Кир",
    glass: "wine_glass",
    method: "build",
    tags: ["classic"],
    ingredients: [
      ["Сухое белое вино", 100],
      ["Ликёр чёрной смородины", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/apneom1504370294.jpg",
  },
  {
    slug: "kir-royale",
    name: "Кир рояль",
    glass: "flute",
    method: "build",
    tags: ["classic"],
    ingredients: [
      ["Брют", 100],
      ["Ликёр чёрной смородины", 12],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/yt9i7n1504370388.jpg",
  },
  {
    slug: "kamikaze",
    name: "Камикадзе",
    glass: "coupe",
    method: "shake",
    tags: ["sour"],
    ingredients: [
      ["Водка", 35],
      ["Апельсиновый ликёр", 25],
      ["Сок лайма", 22],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/d7ff7u1606855412.jpg",
  },
  {
    slug: "lemon-drop",
    name: "Лемон дроп",
    glass: "coupe",
    method: "shake",
    tags: ["sour"],
    ingredients: [
      ["Водка", 45],
      ["Апельсиновый ликёр", 18],
      ["Лимонный сок", 22],
      ["Сахарный сироп", 10],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/mtpxgk1504373297.jpg",
  },
  {
    slug: "long-island-iced-tea",
    name: "Лонг-айленд айс ти",
    glass: "highball",
    method: "build",
    tags: ["classic", "long"],
    ingredients: [
      ["Водка", 15],
      ["Джин", 15],
      ["Светлый ром", 15],
      ["Текила бланко", 15],
      ["Апельсиновый ликёр", 15],
      ["Лимонный сок", 25],
      ["Сахарный сироп", 15],
      ["Кола", 60],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/wx7hsg1504370510.jpg",
  },
  {
    slug: "lemon-elderflower-spritzer",
    name: "Лимонный спритц с бузиной",
    glass: "goblet",
    method: "build",
    tags: ["non-alcoholic", "long"],
    ingredients: [
      ["Сироп бузины", 25],
      ["Лимонный сок", 15],
      ["Газированная вода", 130],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/125w0o1630407389.jpg",
  },
  {
    slug: "margarita",
    name: "Маргарита",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Текила бланко", 50],
      ["Апельсиновый ликёр", 22],
      ["Сок лайма", 25],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/5noda61589575158.jpg",
  },
  {
    slug: "mojito",
    name: "Мохито",
    glass: "highball",
    method: "build",
    tags: ["classic", "long"],
    ingredients: [
      ["Светлый ром", 45],
      ["Сок лайма", 22],
      ["Сахарный сироп", 16],
      ["Мята", 8, "piece"],
      ["Газированная вода", 95],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/metwgh1606770327.jpg",
  },
  {
    slug: "mango-mojito",
    name: "Манговый мохито",
    glass: "highball",
    method: "build",
    tags: ["long"],
    ingredients: [
      ["Светлый ром", 40],
      ["Пюре манго", 45],
      ["Сок лайма", 20],
      ["Сахарный сироп", 12],
      ["Мята", 6, "piece"],
      ["Газированная вода", 75],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/wfqmgm1630406820.jpg",
  },
  {
    slug: "moscow-mule",
    name: "Московский мул",
    glass: "copper_mug",
    method: "build",
    tags: ["classic", "long"],
    ingredients: [
      ["Водка", 45],
      ["Сок лайма", 20],
      ["Имбирное пиво", 120],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/3pylqc1504370988.jpg",
  },
  {
    slug: "mai-tai",
    name: "Май тай",
    glass: "rocks",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Выдержанный ром", 55],
      ["Апельсиновый кюрасао", 18],
      ["Миндальный сироп", 14],
      ["Сок лайма", 25],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/twyrrp1439907470.jpg",
  },
  {
    slug: "mary-pickford",
    name: "Мэри Пикфорд",
    glass: "coupe",
    method: "shake",
    tags: ["classic"],
    ingredients: [
      ["Светлый ром", 45],
      ["Ананасовый сок", 45],
      ["Ликёр мараскино", 8],
      ["Гренадин", 7],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/f9erqb1504350557.jpg",
  },
  {
    slug: "mint-julep",
    name: "Мятный джулеп",
    glass: "julep_cup",
    method: "build",
    tags: ["classic"],
    ingredients: [
      ["Бурбон", 55],
      ["Сахарный сироп", 12],
      ["Мята", 8, "piece"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/squyyq1439907312.jpg",
  },
  {
    slug: "mimosa",
    name: "Мимоза",
    glass: "flute",
    method: "build",
    tags: ["classic"],
    ingredients: [
      ["Брют", 85],
      ["Апельсиновый сок", 65],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/juhcuu1504370685.jpg",
  },
  {
    slug: "monkey-gland",
    name: "Манки глэнд",
    glass: "coupe",
    method: "shake",
    tags: ["classic"],
    ingredients: [
      ["Джин", 45],
      ["Апельсиновый сок", 40],
      ["Гренадин", 7],
      ["Абсент", 2, "dash"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/94psp81504350690.jpg",
  },
  {
    slug: "negroni",
    name: "Негрони",
    glass: "rocks",
    method: "stir",
    tags: ["classic"],
    ingredients: [
      ["Джин", 30],
      ["Кампари", 30],
      ["Красный сладкий вермут", 30],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/qgdu971561574065.jpg",
  },
  {
    slug: "new-york-sour",
    name: "Нью-Йорк сауэр",
    glass: "rocks",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Бурбон", 50],
      ["Лимонный сок", 24],
      ["Сахарный сироп", 18],
      ["Сухое красное вино", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/61wgch1504882795.jpg",
  },
  {
    slug: "old-fashioned",
    name: "Олд фэшн",
    glass: "rocks",
    method: "stir",
    tags: ["classic"],
    ingredients: [
      ["Бурбон", 55],
      ["Сахарный сироп", 8],
      ["Биттер Ангостура", 3, "dash"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/vrwquq1478252802.jpg",
  },
  {
    slug: "old-pal",
    name: "Старый приятель",
    glass: "coupe",
    method: "stir",
    tags: ["classic"],
    ingredients: [
      ["Ржаной виски", 35],
      ["Кампари", 25],
      ["Сухой вермут", 25],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/x03td31521761009.jpg",
  },
  {
    slug: "old-cuban",
    name: "Олд кубан",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Выдержанный ром", 45],
      ["Сок лайма", 20],
      ["Сахарный сироп", 18],
      ["Мята", 6, "piece"],
      ["Биттер Ангостура", 2, "dash"],
      ["Брют", 55],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/eo8gfx1699022995.jpg",
  },
  {
    slug: "orange-rosemary-collins",
    name: "Апельсиновый коллинз с розмарином",
    glass: "highball",
    method: "build",
    tags: ["long"],
    ingredients: [
      ["Джин", 45],
      ["Апельсиновый сок", 35],
      ["Лимонный сок", 17],
      ["Розмариновый сироп", 15],
      ["Газированная вода", 80],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/mokcas1604179977.jpg",
  },
  {
    slug: "paloma",
    name: "Палома",
    glass: "highball",
    method: "build",
    tags: ["classic", "long"],
    ingredients: [
      ["Текила бланко", 50],
      ["Сок лайма", 15],
      ["Грейпфрутовая газировка", 110],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/samm5j1513706393.jpg",
  },
  {
    slug: "pineapple-paloma",
    name: "Ананасовая палома",
    glass: "highball",
    method: "build",
    tags: ["long"],
    ingredients: [
      ["Текила бланко", 45],
      ["Ананасовый сок", 40],
      ["Сок лайма", 15],
      ["Грейпфрутовая газировка", 90],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/pg8iw31593351601.jpg",
  },
  {
    slug: "pina-colada",
    name: "Пина колада",
    glass: "goblet",
    method: "shake",
    tags: ["classic", "long"],
    ingredients: [
      ["Светлый ром", 45],
      ["Ананасовый сок", 95],
      ["Кокосовый крем", 30],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/upgsue1668419912.jpg",
  },
  {
    slug: "penicillin",
    name: "Пенициллин",
    glass: "rocks",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Купажированный скотч", 50],
      ["Торфяной скотч", 8],
      ["Лимонный сок", 23],
      ["Медовый сироп", 15],
      ["Имбирный сироп", 10],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/hc9b1a1521853096.jpg",
  },
  {
    slug: "pegu-club",
    name: "Пегу клаб",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Джин", 48],
      ["Апельсиновый кюрасао", 20],
      ["Сок лайма", 20],
      ["Биттер Ангостура", 1, "dash"],
      ["Апельсиновый биттер", 1, "dash"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/jfkemm1513703902.jpg",
  },
  {
    slug: "pink-lady",
    name: "Розовая леди",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Джин", 40],
      ["Эпплджек", 15],
      ["Лимонный сок", 20],
      ["Гренадин", 10],
      ["Яичный белок", 18],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/5ia6j21504887829.jpg",
  },
  {
    slug: "porto-flip",
    name: "Порто флип",
    glass: "coupe",
    method: "shake",
    tags: ["classic"],
    ingredients: [
      ["Коньяк", 20],
      ["Красный портвейн", 50],
      ["Яичный желток", 1, "piece"],
      ["Сахарный сироп", 5],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/64x5j41504351518.jpg",
  },
  {
    slug: "planters-punch",
    name: "Пунш плантатора",
    glass: "highball",
    method: "shake",
    tags: ["classic", "long"],
    ingredients: [
      ["Тёмный ром", 50],
      ["Ананасовый сок", 55],
      ["Апельсиновый сок", 35],
      ["Сок лайма", 20],
      ["Гренадин", 12],
      ["Биттер Ангостура", 2, "dash"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/fdk8a31606854815.jpg",
  },
  {
    slug: "pornstar-martini",
    name: "Мартини с маракуйей",
    glass: "coupe",
    method: "shake",
    tags: [],
    ingredients: [
      ["Ванильная водка", 45],
      ["Ликёр маракуйи", 20],
      ["Пюре маракуйи", 30],
      ["Сок лайма", 15],
      ["Ванильный сироп", 10],
      ["Просекко", 40],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/xjhjdf1630406071.jpg",
  },
  {
    slug: "rusty-nail",
    name: "Расти нейл",
    glass: "rocks",
    method: "stir",
    tags: ["classic"],
    ingredients: [
      ["Скотч", 45],
      ["Драмбуи", 25],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/yqsvtw1478252982.jpg",
  },
  {
    slug: "ramos-gin-fizz",
    name: "Рамос джин физз",
    glass: "highball",
    method: "shake",
    tags: ["classic", "long"],
    ingredients: [
      ["Джин", 45],
      ["Лимонный сок", 15],
      ["Сок лайма", 15],
      ["Сахарный сироп", 22],
      ["Сливки", 25],
      ["Яичный белок", 20],
      ["Померанцевая вода", 2, "dash"],
      ["Газированная вода", 55],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/967t911643844053.jpg",
  },
  {
    slug: "rum-sour",
    name: "Ром сауэр",
    glass: "coupe",
    method: "shake",
    tags: ["sour"],
    ingredients: [
      ["Выдержанный ром", 50],
      ["Лимонный сок", 23],
      ["Сахарный сироп", 16],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/bylfi21504886323.jpg",
  },
  {
    slug: "rum-old-fashioned",
    name: "Ромовый олд фэшн",
    glass: "rocks",
    method: "stir",
    tags: ["classic"],
    ingredients: [
      ["Выдержанный ром", 55],
      ["Сахарный сироп", 8],
      ["Биттер Ангостура", 2, "dash"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/otn2011504820649.jpg",
  },
  {
    slug: "sazerac",
    name: "Сазерак",
    glass: "rocks",
    method: "stir",
    tags: ["classic"],
    ingredients: [
      ["Ржаной виски", 55],
      ["Абсент", 5],
      ["Сахарный сироп", 8],
      ["Биттер Пейшо", 3, "dash"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/vvpxwy1439907208.jpg",
  },
  {
    slug: "sidecar",
    name: "Сайдкар",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Коньяк", 50],
      ["Апельсиновый ликёр", 22],
      ["Лимонный сок", 22],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/x72sik1606854964.jpg",
  },
  {
    slug: "spritz",
    name: "Апероль спритц",
    glass: "goblet",
    method: "build",
    tags: ["classic", "long"],
    ingredients: [
      ["Просекко", 90],
      ["Апероль", 60],
      ["Газированная вода", 30],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/j9evx11504373665.jpg",
  },
  {
    slug: "salty-dog",
    name: "Солёный пёс",
    glass: "highball",
    method: "build",
    tags: ["long"],
    ingredients: [
      ["Джин", 45],
      ["Грейпфрутовый сок", 110],
      ["Морская соль", 1, "dash"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/4vfge01504890216.jpg",
  },
  {
    slug: "sea-breeze",
    name: "Морской бриз",
    glass: "highball",
    method: "build",
    tags: ["classic", "long"],
    ingredients: [
      ["Водка", 45],
      ["Клюквенный сок", 100],
      ["Грейпфрутовый сок", 40],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/7rfuks1504371562.jpg",
  },
  {
    slug: "screwdriver",
    name: "Отвёртка",
    glass: "highball",
    method: "build",
    tags: ["classic", "long"],
    ingredients: [
      ["Водка", 45],
      ["Апельсиновый сок", 125],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/8xnyke1504352207.jpg",
  },
  {
    slug: "stinger",
    name: "Стингер",
    glass: "coupe",
    method: "stir",
    tags: ["classic"],
    ingredients: [
      ["Коньяк", 50],
      ["Белый мятный ликёр", 20],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/2ahv791504352433.jpg",
  },
  {
    slug: "tom-collins",
    name: "Том Коллинз",
    glass: "highball",
    method: "build",
    tags: ["classic", "long", "sour"],
    ingredients: [
      ["Джин", 45],
      ["Лимонный сок", 25],
      ["Сахарный сироп", 16],
      ["Газированная вода", 95],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/7cll921606854636.jpg",
  },
  {
    slug: "tequila-sunrise",
    name: "Текила санрайз",
    glass: "highball",
    method: "build",
    tags: ["classic", "long"],
    ingredients: [
      ["Текила бланко", 50],
      ["Апельсиновый сок", 115],
      ["Гренадин", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/quqyqp1480879103.jpg",
  },
  {
    slug: "last-word",
    name: "Последнее слово",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Джин", 23],
      ["Зелёный шартрез", 23],
      ["Ликёр мараскино", 23],
      ["Сок лайма", 23],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/91oule1513702624.jpg",
  },
  {
    slug: "vesper",
    name: "Веспер",
    glass: "coupe",
    method: "shake",
    tags: ["classic"],
    ingredients: [
      ["Джин", 55],
      ["Водка", 20],
      ["Лилле блан", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/mtdxpa1504374514.jpg",
  },
  {
    slug: "white-lady",
    name: "Белая леди",
    glass: "coupe",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Джин", 45],
      ["Апельсиновый ликёр", 22],
      ["Лимонный сок", 20],
      ["Яичный белок", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/jofsaz1504352991.jpg",
  },
  {
    slug: "whiskey-sour",
    name: "Виски сауэр",
    glass: "rocks",
    method: "shake",
    tags: ["classic", "sour"],
    ingredients: [
      ["Бурбон", 50],
      ["Лимонный сок", 24],
      ["Сахарный сироп", 18],
      ["Яичный белок", 15],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/hbkfsh1589574990.jpg",
  },
  {
    slug: "white-russian",
    name: "Белый русский",
    glass: "rocks",
    method: "build",
    tags: ["classic"],
    ingredients: [
      ["Водка", 45],
      ["Кофейный ликёр", 25],
      ["Сливки", 30],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/vsrupw1472405732.jpg",
  },
  {
    slug: "zombie",
    name: "Зомби",
    glass: "highball",
    method: "shake",
    tags: ["classic", "long"],
    ingredients: [
      ["Светлый ром", 30],
      ["Выдержанный ром", 30],
      ["Тёмный ром", 20],
      ["Сок лайма", 22],
      ["Грейпфрутовый сок", 20],
      ["Фалернум", 15],
      ["Гренадин", 8],
      ["Биттер Ангостура", 1, "dash"],
    ],
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/2en3jk1509557725.jpg",
  },
];
