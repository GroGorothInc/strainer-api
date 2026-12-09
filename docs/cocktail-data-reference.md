# Референс данных коктейлей для фронтенда

Три примера показывают исходные данные, которые фронтенд планирует использовать в каталоге и рецептах. Это не контракт API: согласованный формат списка описан в [ADR 0003](adr/0003-cocktail-catalog.md), где публичный идентификатор называется `slug`. Пути в `imageUrl` приведены для примера.

```json
[
  {
    "id": "manhattan",
    "name": "Манхэттен",
    "imageUrl": "/images/cocktails/manhattan.jpg",
    "glass": "coupe",
    "garnish": ["Коктейльная вишня"],
    "ingredients": [
      { "name": "Ржаной виски", "amount": 50, "unit": "ml" },
      { "name": "Красный сладкий вермут", "amount": 20, "unit": "ml" },
      { "name": "Биттер Ангостура", "amount": 1, "unit": "dash" }
    ],
    "method": "stir",
    "instructions": [
      "Соедините ингредиенты со льдом в смесительном стакане.",
      "Перемешайте и процедите в охлаждённый бокал."
    ],
    "tags": ["classic"]
  },
  {
    "id": "pisco-sour",
    "name": "Писко сауэр",
    "imageUrl": "/images/cocktails/pisco-sour.jpg",
    "glass": "goblet",
    "garnish": ["Несколько капель ароматического биттера"],
    "ingredients": [
      { "name": "Писко", "amount": 60, "unit": "ml" },
      { "name": "Лимонный сок", "amount": 30, "unit": "ml" },
      { "name": "Сахарный сироп", "amount": 20, "unit": "ml" },
      { "name": "Яичный белок", "amount": 1, "unit": "piece" }
    ],
    "method": "shake",
    "instructions": [
      "Положите в шейкер лёд, добавьте ингредиенты и взбейте.",
      "Процедите в охлаждённый бокал."
    ],
    "tags": ["sour"]
  },
  {
    "id": "ginger-highball",
    "name": "Безалкогольный имбирный хайбол",
    "imageUrl": "/images/cocktails/ginger-highball.jpg",
    "glass": "highball",
    "garnish": ["Кружок лайма"],
    "ingredients": [
      { "name": "Газированная вода", "amount": 120, "unit": "ml" },
      { "name": "Имбирный сироп", "amount": 20, "unit": "ml" },
      { "name": "Сок лайма", "amount": 15, "unit": "ml" }
    ],
    "method": "build",
    "instructions": [
      "Наполните высокий стакан льдом и добавьте имбирный сироп и сок лайма.",
      "Долейте газированную воду и слегка перемешайте."
    ],
    "tags": ["non-alcoholic", "long"]
  }
]
```
