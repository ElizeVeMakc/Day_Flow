# Day Flow

Учебный планер с календарём: задачи по дням, фильтры и позже — свой бэкенд.

## Зачем этот проект

Вернуть навык писать код руками, разобраться в современном фронтенде и подготовить базу для бэкенда на Go. Код пишется самостоятельно, шаг за шагом.

## Стек (сейчас)

- React + JavaScript
- Vite

Дальше по плану: TypeScript, Redux Toolkit, Next.js, Go API.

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

## Дорожная карта

### Этап 1: React + JavaScript (текущий)

Вспомнить JS, хуки и стейт.

- [x] Пустой проект Vite + React
- [x] Выбор даты (`input type="date"`) и `useState`
- [ ] Список задач по выбранной дате (`.filter()` + `.map()`)
- [ ] Добавление задачи
- [ ] Удаление по `id`
- [ ] Чекбокс выполнено / не выполнено
- [ ] Редактирование текста задачи
- [ ] Живой поиск по названию
- [ ] Сохранение в `localStorage` (`useEffect`)

### Этап 2: TypeScript + Redux Toolkit

- [ ] Проект на Vite + React + TypeScript
- [ ] Интерфейс `ITask` (без `any`)
- [ ] Задачи в `tasksSlice`
- [ ] Типы для пропсов, событий и хуков стора

### Этап 3: Next.js (App Router)

- [ ] Next.js + TypeScript
- [ ] Страницы `/` и `/calendar`
- [ ] Server vs Client Components (`'use client'`)

### Этап 4: Бэкенд на Go

- [ ] HTTP-сервер на Go
- [ ] `GET/POST/PUT/DELETE` для `/tasks`
- [ ] Связка фронта с API через `fetch`

## Для ИИ-ассистента

Правила наставника живут в [`.cursor/rules/learning-mentor.mdc`](.cursor/rules/learning-mentor.mdc) — Cursor подхватывает их автоматически.
