# Issue tracker: GitHub

Задачи и спецификации backend хранятся в GitHub Issues репозитория
`GroGorothInc/strainer-api`. Для работы использовать `gh`.

- Читать задачу: `gh issue view <number>`.
- Просматривать задачи: `gh issue list`.
- Создавать и изменять задачи в этом репозитории.
- При создании задач сначала проверять целевой репозиторий:
  `gh repo view --json nameWithOwner`.
- Для многострочного текста передавать содержимое через файл.

Связанные задачи и зависимости оформлять средствами GitHub, если они
доступны; иначе указывать связь в описании задачи.

Общая доска проекта:
https://github.com/orgs/GroGorothInc/projects/1

Статусы на доске: Todo, In progress, Done. Метки triage не заменяют статусы.

PRs as a request surface: no.
