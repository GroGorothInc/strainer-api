export const cocktails = [
  {
    id: "c2d7b1d0-06e3-4f71-a2d9-4c45f91e1001",
    slug: "manhattan",
    name: "Манхэттен",
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/yk70e31606771240.jpg",
    glass: "coupe",
    method: "stir",
  },
  {
    id: "c2d7b1d0-06e3-4f71-a2d9-4c45f91e1002",
    slug: "pisco-sour",
    name: "Писко сауэр",
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/tsssur1439907622.jpg",
    glass: "goblet",
    method: "shake",
  },
  {
    id: "c2d7b1d0-06e3-4f71-a2d9-4c45f91e1003",
    slug: "ginger-highball",
    name: "Безалкогольный имбирный хайбол",
    imageUrl:
      "https://www.thecocktaildb.com/images/media/drink/yswuwp1469090992.jpg",
    glass: "highball",
    method: "build",
  },
] as const;

export const ingredients = [
  { name: "Ржаной виски" },
  { name: "Красный сладкий вермут" },
  { name: "Биттер Ангостура" },
  { name: "Писко" },
  { name: "Лимонный сок" },
  { name: "Сахарный сироп" },
  { name: "Яичный белок" },
  { name: "Газированная вода" },
  { name: "Имбирный сироп" },
  { name: "Сок лайма" },
] as const;

export const cocktailIngredients = [
  {
    cocktailSlug: "manhattan",
    ingredientName: "Ржаной виски",
    amount: "50",
    unit: "ml",
    position: 1,
  },
  {
    cocktailSlug: "manhattan",
    ingredientName: "Красный сладкий вермут",
    amount: "20",
    unit: "ml",
    position: 2,
  },
  {
    cocktailSlug: "manhattan",
    ingredientName: "Биттер Ангостура",
    amount: "1",
    unit: "dash",
    position: 3,
  },
  {
    cocktailSlug: "pisco-sour",
    ingredientName: "Писко",
    amount: "60",
    unit: "ml",
    position: 1,
  },
  {
    cocktailSlug: "pisco-sour",
    ingredientName: "Лимонный сок",
    amount: "30",
    unit: "ml",
    position: 2,
  },
  {
    cocktailSlug: "pisco-sour",
    ingredientName: "Сахарный сироп",
    amount: "20",
    unit: "ml",
    position: 3,
  },
  {
    cocktailSlug: "pisco-sour",
    ingredientName: "Яичный белок",
    amount: "1",
    unit: "piece",
    position: 4,
  },
  {
    cocktailSlug: "ginger-highball",
    ingredientName: "Газированная вода",
    amount: "120",
    unit: "ml",
    position: 1,
  },
  {
    cocktailSlug: "ginger-highball",
    ingredientName: "Имбирный сироп",
    amount: "20",
    unit: "ml",
    position: 2,
  },
  {
    cocktailSlug: "ginger-highball",
    ingredientName: "Сок лайма",
    amount: "15",
    unit: "ml",
    position: 3,
  },
] as const;

export const tags = [
  { name: "classic" },
  { name: "sour" },
  { name: "non-alcoholic" },
  { name: "long" },
] as const;

export const cocktailTags = [
  { cocktailSlug: "manhattan", tagName: "classic" },
  { cocktailSlug: "pisco-sour", tagName: "sour" },
  { cocktailSlug: "ginger-highball", tagName: "non-alcoholic" },
  { cocktailSlug: "ginger-highball", tagName: "long" },
] as const;
