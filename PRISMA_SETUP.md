# Prisma Setup Guide

## Быстрый старт

### 1. Настройка базы данных

Создайте файл `.env` в корне проекта и добавьте строку подключения к PostgreSQL:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/bmd_one_studio?schema=public"
```

### 2. Применение схемы к базе данных

Выберите один из вариантов:

**Вариант A: Миграции (рекомендуется для production)**
```bash
npm run prisma:migrate
```

**Вариант B: Push схемы (для быстрой разработки)**
```bash
npm run prisma:push
```

### 3. Заполнение базы данных

После применения схемы заполните базу данных существующими данными:

```bash
npm run prisma:seed
```

Этот скрипт импортирует все данные из `src/data/database.ts` в базу данных.

## Доступные команды

- `npm run prisma:generate` - Генерация Prisma Client
- `npm run prisma:migrate` - Создание и применение миграций
- `npm run prisma:push` - Применение схемы без миграций
- `npm run prisma:studio` - Открыть Prisma Studio (GUI для базы данных)
- `npm run prisma:seed` - Заполнить базу данных тестовыми данными

## Использование в коде

### Импорт Prisma Client

```typescript
import { prisma } from '@/lib/prisma'
```

### Использование helper функций

```typescript
import { 
  getPortfolioBySlug, 
  getAllPortfolios,
  getBlogBySlug,
  getShopItemBySlug 
} from '@/lib/db-helpers'

// Получить портфолио по slug
const portfolio = await getPortfolioBySlug('apple')

// Получить все блоги
const blogs = await getAllBlogs()

// Поиск по портфолио
const results = await searchPortfolios('design')
```

### Прямое использование Prisma Client

```typescript
import { prisma } from '@/lib/prisma'

// Создание записи
const newPortfolio = await prisma.portfolio.create({
  data: {
    title: 'New Project',
    slug: 'new-project',
    // ... остальные поля
  }
})

// Обновление записи
await prisma.portfolio.update({
  where: { slug: 'new-project' },
  data: { title: 'Updated Title' }
})

// Удаление записи
await prisma.portfolio.delete({
  where: { slug: 'new-project' }
})
```

## Модели данных

### Portfolio
- `id` - UUID (автоматически)
- `title` - Название проекта
- `slug` - Уникальный идентификатор
- `image` - URL изображения
- `description` - Краткое описание
- `fullDescription` - Полное описание
- `category` - Категория
- `tags` - Массив тегов
- `date` - Дата создания
- `client` - Клиент (опционально)
- `services` - Массив услуг
- `gallery` - Массив изображений галереи
- `link` - Ссылка на проект (опционально)

### Blog
- `id` - UUID (автоматически)
- `title` - Заголовок поста
- `slug` - Уникальный идентификатор
- `excerpt` - Краткое описание
- `content` - Полный текст поста
- `author` - Автор
- `date` - Дата публикации
- `tags` - Массив тегов
- `readTime` - Время чтения (минуты)
- `featuredImage` - Изображение (опционально)

### Shop
- `id` - UUID (автоматически)
- `title` - Название товара/услуги
- `slug` - Уникальный идентификатор
- `description` - Описание
- `price` - Цена
- `currency` - Валюта (по умолчанию USD)
- `category` - Категория
- `image` - URL изображения
- `type` - Тип: 'product' или 'service'
- `features` - Массив особенностей
- `link` - Ссылка (опционально)
- `inStock` - В наличии (boolean)

## Миграции

При изменении схемы в `prisma/schema.prisma`:

1. Создайте миграцию:
   ```bash
   npm run prisma:migrate
   ```
   Введите имя миграции при запросе.

2. Примените миграцию:
   ```bash
   npm run prisma:migrate
   ```

Миграции сохраняются в `prisma/migrations/` и могут быть применены на других окружениях.

## Prisma Studio

Визуальный редактор базы данных:

```bash
npm run prisma:studio
```

Откроется веб-интерфейс на `http://localhost:5555` для просмотра и редактирования данных.

## Развертывание на Vercel

1. Установите переменную окружения `DATABASE_URL` в настройках проекта Vercel
2. При деплое Prisma Client будет автоматически сгенерирован благодаря `postinstall` скрипту
3. Для применения миграций используйте Vercel CLI или добавьте команду в build процесс

## Troubleshooting

### Ошибка подключения к базе данных
- Проверьте `DATABASE_URL` в `.env`
- Убедитесь, что база данных запущена и доступна
- Проверьте права доступа пользователя

### Prisma Client не найден
```bash
npm run prisma:generate
```

### Ошибки типов TypeScript
```bash
npm run prisma:generate
```
Убедитесь, что Prisma Client сгенерирован перед использованием.
