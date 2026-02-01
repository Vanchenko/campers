# Campers Rental App
Вебзастосунок для перегляду та вибору кемперів з можливістю фільтрації, додавання до обраного та перегляду детальної інформації про кожен транспортний засіб.
Проєкт реалізований з використанням React та фронтенд-стеку.

## Tech Stack
- **React** + **Vite**
- **Redux Toolkit**
- **Redux Persist** (збереження обраних кемперів)
- **React Router v6**
- **Formik + Yup** (форма бронювання)
- **react-datepicker**
- **CSS Modules**
- **SVG sprite**

## Pages & Routing
- `/` — Home page (hero section)
- `/catalog` — Список кемперів з фільтрацією та кнопкою *Load More*
- `/catalog/:id` — Детальна сторінка кемпера
  - `index` — Features (вкладка за замовчуванням)
  - `/features` — Features
  - `/reviews` — Reviews
- `*` — сторінка 404 (Not Found)

Навігація реалізована через layout-компонент `Navigation` з використанням `<Outlet />`.

## Data & Backend
Використовується REST API:
- `GET /campers` — отримання списку кемперів
- `GET /campers/:id` — отримання даних одного кемпера
При перезавантаженні сторінки деталей дані завантажуються повторно за `id`.
Поточний кемпер зберігається у Redux (`currentCamper`).

## Redux Structure

### Campers slice
- `items` — список кемперів
- `current` — поточний кемпер
- `isLoading`
- `error`

### Filters slice
- `location` — місто
- `equipment` — чекбокси (AC, kitchen, TV тощо)
- `vehicleType` — radio buttons

Фільтрація виконується **на фронтенді** через memoized selector `selectFilteredCampers`.

### Favorites slice (persisted)
- масив ID обраних кемперів
- зберігається у `localStorage`

## Catalog Logic
- Початкова кількість карток: **4**
- Кнопка **Load More** додає по 4 елементи
- При зміні фільтрів:
  - скидається ліміт
  - застосовуються нові критерії
- Картки рендеряться через `<CampersList />`

## Camper Card
- Зображення
- Назва + ціна
- Рейтинг + локація
- Короткий опис (1 рядок з `ellipsis`)
- Features
- Кнопка додавання в обране
Ціна зберігається як число та відображається у форматі `8000,00 €`.

## Features & Reviews
Дані кемпера передаються у вкладки через:
<Outlet context={camper} />
та отримуються у дочірніх компонентах через:
const camper = useOutletContext();

## Booking Form
- Реалізована з використанням Formik + Yup
- Використовується react-datepicker
- Мінімальна дата — поточна
При відправці:
- кнопка блокується
- показується success toast
Дані не зберігаються у Redux (згідно з вимогами)

## Error & Loading Handling
- Глобальний loader — через Suspense
- Локальні loaders — у сторінках, де завантажуються дані
- Помилки отримуються з Redux (error) та відображаються користувачу
- Передбачена сторінка 404 Not Found

## Run Project Locally
### Prerequisites
- Node.js (LTS recommended)
- npm

### Install dependencies
  npm install

### Start development server
  npm run dev


### Відкрийте застосунок у браузері за адресою, яку покаже термінал
  (зазвичай http://localhost:5173).

### Build for production
  npm run build

### Preview production build
  npm run preview

## Notes
- Проєкт адаптований під сучасні браузери
- Дотримано принципів компонентної архітектури
- Layout, loaders та error-handling реалізовані згідно з best practices