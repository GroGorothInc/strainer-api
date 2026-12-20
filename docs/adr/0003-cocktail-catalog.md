# ADR 0003: Схема каталога коктейлей и контракт списка

## Контекст

Задача #6 добавляет первый маршрут каталога — `GET /cocktails`. Фронтенду нужны карточки со ссылкой на рецепт, названием и изображением, но схема должна сразу поддерживать данные из [референса](../cocktail-data-reference.md): бокал, метод, теги и состав с дозировками. Задача #7 откроет рецепт по идентификатору и добавит гарнир и инструкции.

Проект изучает backend и SQL, поэтому решения должны быть понятны вручную и не прятать работу с базой за ORM.

## Решение

### Таблицы

`cocktails`:

- `id uuid PRIMARY KEY DEFAULT gen_random_uuid()` — внутренний ключ.
- `slug text NOT NULL UNIQUE` — публичный идентификатор; формат `^[a-z0-9]+(-[a-z0-9]+)*$`.
- `name text NOT NULL UNIQUE`.
- `image_url text NOT NULL` — абсолютный внешний URL изображения.
- `glass glass_type NULL`, `method preparation_method NULL`.
- `created_at timestamptz NOT NULL DEFAULT now()`.

`ingredients`:

- `id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY`.
- `name text NOT NULL UNIQUE`.

`cocktail_ingredients`:

- `id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY`.
- `cocktail_id uuid NOT NULL REFERENCES cocktails(id) ON DELETE CASCADE`.
- `ingredient_id integer NOT NULL REFERENCES ingredients(id)`.
- `amount numeric(6,2) NULL`, `unit unit_type NULL`, `note text NULL`.
- `position integer NOT NULL`.
- `UNIQUE (cocktail_id, ingredient_id)`, `UNIQUE (cocktail_id, position)`.

`tags`:

- `id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY`.
- `name text NOT NULL UNIQUE`.

`cocktail_tags`:

- `cocktail_id uuid NOT NULL REFERENCES cocktails(id) ON DELETE CASCADE`.
- `tag_id integer NOT NULL REFERENCES tags(id)`.
- `PRIMARY KEY (cocktail_id, tag_id)`.

### Перечисления

- `glass_type`: `coupe`, `goblet`, `highball`.
- `preparation_method`: `stir`, `shake`, `build`.
- `unit_type`: `ml`, `dash`, `piece`.

Новые значения добавляются через `ALTER TYPE ... ADD VALUE`, когда появляется коктейль с ними. Удаление значений не предусмотрено.

### Идентификаторы

Наружу отдаётся `slug` в поле `slug`, а не UUID: имя поля явно показывает, что значение используется в адресе. UUID остаётся внутренним ключом: переименование slug не затрагивает внешние ключи. Slug считается постоянным после публикации; смена slug с редиректами в текущий объём не входит.

### Исходный контракт `GET /cocktails` (#6)

Успешный ответ — `200 OK` и массив без конверта. Пустой каталог — `200 OK` и `[]`.

```json
[
  {
    "slug": "manhattan",
    "name": "Манхэттен",
    "imageUrl": "https://example.com/images/manhattan.jpg",
    "glass": "coupe",
    "method": "stir",
    "tags": ["classic"],
    "ingredients": [
      { "name": "Ржаной виски", "amount": 50, "unit": "ml", "note": null },
      { "name": "Красный сладкий вермут", "amount": 20, "unit": "ml", "note": null },
      { "name": "Биттер Ангостура", "amount": 1, "unit": "dash", "note": null }
    ]
  }
]
```

Правила:

- `slug` — публичный идентификатор коктейля.
- Коктейли упорядочены по `name ASC`; ингредиенты — по `position`; теги — по имени.
- `glass`, `method`, `amount`, `unit`, `note` могут быть `null`.
- Ингредиент без точной дозировки получает `amount = null` и пояснение в `note`, например «по вкусу».
- Наружу не отдаются внутренние `id`, `created_at` и позиции.

### Поиск и пагинация `GET /cocktails` (#12)

После реализации #12 маршрут будет возвращать `200 OK` и объект `PaginatedResponse<T>`. Тип можно переиспользовать в других маршрутах с постраничной выдачей.

```ts
interface PaginatedResponse<T> {
  items: T[];
  page: number;
  size: number;
  totalItems: number;
}
```

- `items` содержит коктейли в исходном формате. Поиск, подсчёт совпадений и пагинация выполняются в PostgreSQL. Для выборки и подсчёта применяется одно условие поиска. Порядок выдачи сохраняется по `name ASC`.
- `q` задаёт поиск по части названия без учёта регистра. Пробелы по краям удаляются. Пустое или отсутствующее `q` соответствует всему каталогу. Поиск использует `ILIKE` с экранированием `%`, `_` и символа экранирования во введённом тексте.
- `page` начинается с 1 и по умолчанию равен 1. Переданные `page` и `size` должны быть положительными целыми числами. Нулевые, отрицательные, дробные, пустые и нечисловые значения дают `400 Bad Request`.
- При явном `size` сервер использует запрошенный размер страницы. В ответе `size` равен этому размеру даже на неполной последней странице. При пропуске `size` все совпадения составляют одну страницу, и `size` равен `totalItems`, включая 0 для пустой выдачи.
- `totalItems` содержит число всех совпадений до пагинации. Запрос страницы за пределами выдачи возвращает `200 OK`, пустой `items` и исходный `totalItems`. Фронтенд передаёт `size` для автоподгрузки и запрашивает следующую страницу, пока `page * size < totalItems`.

Новый контракт вводится сразу в ветке API для #12. Фронтенд подключается к нему в рамках общей истории #11, когда интерфейс будет готов.

### Ошибки

Отказ соединения с PostgreSQL во время запроса даёт `503 Service Unavailable` с телом `{ "statusCode": 503, "message": "Database unavailable" }`. Прочие ошибки остаются `500`, чтобы сбой соединения не маскировал ошибки кода.

### Миграции и данные

- Схема описывается в Drizzle, миграции генерируются `drizzle-kit generate` и применяются явной командой `npm run db:migrate`; при старте API миграции не выполняются.
- Сид `npm run db:seed` идемпотентен, использует зашитые UUID и slug для трёх коктейлей и upsert по уникальным ключам.
- Изображения не хранятся в репозитории: в `image_url` записывается внешний URL.

### Тестовая база

E2E работает с отдельной базой `strainer_test`, создаваемой командой `npm run db:create-test`. Подключение задаётся в `TEST_DATABASE_URL`. Vitest `globalSetup` накатывает миграции и очищает таблицы, поэтому dev-данные не затрагиваются.

### Вне объёма #6

Гарнир и инструкции — в #7. Поиск, фильтрация и пагинация, локальное хранение изображений, повторные попытки подключения, health-check и API редактирования каталога остаются отдельными задачами.

## Последствия

- Элементы списка содержат почти весь рецепт. Быстрый просмотр может потребовать отдельного пересмотра состава элементов.
- Внешние изображения могут стать недоступны по вине чужого хоста.
- Один ингредиент нельзя добавить в коктейль дважды; при необходимости правило меняется миграцией.
- Расширение перечислений требует миграции, зато база не принимает опечатки в методе, бокале и единице.
- `updated_at` появится вместе со сценарием редактирования.
