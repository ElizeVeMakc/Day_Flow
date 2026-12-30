# Day Flow

Учебный планер: задачи по дням, позже — календарь со встречами, напоминания, трекер привычек и свой бэкенд.

## Зачем этот проект

Вернуть навык писать код руками, подтянуть фронтенд и заложить базу бэкенда: Go, Docker, Kafka. Код пишется самостоятельно, шаг за шагом.

## Стек

**Сейчас:** React + TypeScript, Vite, Redux Toolkit

**По плану:** Next.js → Go API → Docker → Kafka

## Как запустить

```bash
npm install
npm run dev
```

Открой адрес из терминала (обычно `http://localhost:5173/`).

## Модель задачи

```json
{
  "id": "1733572800000",
  "title": "Погулять 12 000 шагов",
  "date": "2026-12-07",
  "isCompleted": false
}
```

## Дорожная карта (обзор)

Детали по направлениям — в папке [`learning/`](./learning/README.md). Здесь только крупные этапы проекта.

### Этап 1: React + JavaScript

- [x] Пустой проект Vite + React
- [x] Выбор даты (`input type="date"`) и `useState`
- [x] Список задач по выбранной дате (`.filter()` + `.map()`)
- [x] Добавление задачи
- [x] Удаление по `id`
- [x] Чекбокс выполнено / не выполнено
- [x] Редактирование текста задачи
- [x] Живой поиск по названию
- [x] Сохранение в `localStorage` (`useEffect`)

→ темы: [`learning/frontend.md`](./learning/frontend.md)

### Продуктовые фичи (бэклог, не вместо учёбы)

База задач уже есть. Ниже — идеи продукта. Их можно делать **кусочками** между этапами или после API, но **не вместо** TypeScript → Next → Go.

- [ ] Календарь со встречами и событиями (раздел `/calendar`, переключение вида: день / неделя / месяц / год — как Google Calendar)
- [ ] Переключение светлой и тёмной темы (сейчас тема системная; свой переключатель — позже, см. [`learning/next.md`](./learning/next.md))
- [ ] Напоминания по задаче (время, статус «напомнить», отображение в календаре)
- [ ] Трекер полезных привычек (отдельный раздел: например «не курила», шаги за день и т.п. мб придумать систему коинов (надо изучать рынок продукта трекера привычек) Должно быть пгалочка (отображать в календаре))

Имеет смысл сначала пройти этап 2 (типы + стор) — так новые сущности (`Event`, `Reminder`, `Habit`) будет проще описывать. Часть календаря пересекается с этапом 3 (`/calendar`).

### Этап 2: TypeScript + Redux Toolkit

- [x] Vite + React + TypeScript
- [x] Интерфейс `ITask` (без `any`)
- [x] Задачи в `tasksSlice`
- [x] Типы для пропсов, событий и хуков стора

→ [`learning/frontend.md`](./learning/frontend.md)

### Этап 3: Next.js (App Router)

- [ ] Next.js + TypeScript
- [ ] Страницы `/` и `/calendar`
- [ ] Server vs Client Components (`'use client'`)
- [ ] Мок-API: задержка, loading, ошибка (кнопка на UI), retry — до настоящего Go
- [ ] Календарь: переключение вида день / неделя / месяц / год

→ [`learning/next.md`](./learning/next.md) · материалы: [`learning/materials.md`](./learning/materials.md)

### Этап 4: Бэкенд на Go

- [ ] HTTP-сервер на Go
- [ ] `GET/POST/PUT/DELETE` для `/tasks`
- [ ] Связка фронта с API через `fetch`
- [ ] Хранение: in-memory → БД

→ [`learning/backend.md`](./learning/backend.md)

### Этап 5: Docker

- [ ] Образ и контейнер, базовый CLI
- [ ] Dockerfile для API
- [ ] Compose: API + БД (+ позже Kafka)

→ [`learning/docker.md`](./learning/docker.md)

### Этап 6: Kafka

- [ ] Идея брокера: producer / consumer / topic
- [ ] Учебное событие из API (например «задача создана»)
- [ ] Поднять Kafka в Compose рядом со стеком

→ [`learning/kafka.md`](./learning/kafka.md)

## Для ИИ-ассистента

Правила наставника: [`.cursor/rules/learning-mentor.mdc`](.cursor/rules/learning-mentor.mdc)  
Программа по темам: [`learning/`](./learning/README.md)
