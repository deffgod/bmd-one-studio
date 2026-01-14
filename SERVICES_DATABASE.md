# Services & Briefs Database Documentation

## Обзор

База данных услуг и брифов интегрирована из файлов:
- `guidelines/services-database.js` - база данных услуг, категорий и ценообразования
- `guidelines/brief-questions.js` - конфигурация вопросов для различных типов брифов

## Структура данных

### ServiceCategory (Категории услуг)

Категории услуг с базовыми ценами и настройками.

**Примеры категорий:**
- Graphic Design (Графический дизайн)
- UI/UX Design
- Web Development
- Mobile App Development
- Blockchain Development
- и другие...

**Поля:**
- `id` - UUID
- `slug` - Уникальный идентификатор (например, 'graphic', 'ui-ux')
- `name` - Название на английском
- `nameRu` - Название на русском
- `icon` - Эмодзи иконка
- `pricing` - Связь с Pricing (базовая цена)

### ServiceSubcategory (Подкатегории услуг)

Подкатегории внутри каждой категории услуг.

**Примеры:**
- В категории "Marketing & advertising":
  - Postcards and flyers
  - Posters, banners and billboards
  - Infographics
  - и другие...

**Поля:**
- `id` - UUID
- `slug` - Уникальный идентификатор (формат: `{categoryId}-{subcategoryId}`)
- `name` - Название подкатегории
- `categoryId` - Связь с ServiceCategory
- `items` - Связь с ServiceItem (массив элементов)

### ServiceItem (Элементы услуг)

Отдельные элементы услуг в подкатегориях.

**Поля:**
- `id` - UUID
- `name` - Название на английском
- `nameRu` - Название на русском (перевод)
- `subcategoryId` - Связь с ServiceSubcategory

### ClientType (Типы клиентов)

Типы клиентов влияют на ценообразование через множители.

**Типы:**
- `individual` - Физическое лицо (множитель: 0.8)
- `company` - Компания (множитель: 1.2)

**Поля:**
- `id` - UUID
- `slug` - Уникальный идентификатор
- `name` - Название на английском
- `nameRu` - Название на русском
- `icon` - Эмодзи иконка
- `multiplier` - Множитель для расчета цены

### Pricing (Ценообразование)

Настройки ценообразования для каждой категории услуг.

**Поля:**
- `id` - UUID
- `categoryId` - Связь с ServiceCategory (один к одному)
- `basePrice` - Базовая цена категории
- `itemMultiplier` - Множитель за каждый дополнительный элемент (по умолчанию 0.3)

### BriefType (Типы брифов)

Различные типы брифов для сбора информации о проектах.

**Типы брифов:**
- `logobook` - Логобук
- `brandbook` - Брендбук
- `corporate-site` - Корпоративный сайт
- `landing` - Лендинг
- `online-store` - Интернет-магазин
- `mobile-app` - Мобильное приложение
- `promo-video` - Промо-видео
- `motion-design` - Моушн-дизайн
- `smm-branding` - SMM брендинг
- `graphic-banner` - Графический баннер
- `whitepaper` - Вайтпейпер
- `pitch-deck` - Питч-дек
- `corporate-presentation` - Корпоративная презентация
- `training-guide` - Обучающий гайдлайн
- `telegram-bot` - Telegram бот
- `telegram-stickers` - Telegram стикеры
- `package-design` - Дизайн упаковки
- `plastic-surgeon-site` - Сайт пластического хирурга
- `brand-character` - Брендовый персонаж
- `brand-audit` - Бренд-аудит
- `website-audit` - Аудит сайта
- `3d-model` - 3D модель
- `nft` - NFT

**Поля:**
- `id` - UUID
- `slug` - Уникальный идентификатор
- `name` - Название типа брифа
- `nameRu` - Название на русском
- `description` - Описание (опционально)
- `questions` - Связь с BriefQuestion (массив вопросов)

### BriefQuestion (Вопросы брифов)

Вопросы для каждого типа брифа.

**Типы вопросов:**
- `text` - Текстовое поле
- `single` - Один вариант из списка
- `multi` - Несколько вариантов из списка

**Поля:**
- `id` - UUID
- `key` - Уникальный ключ вопроса (например, 'project-name', 'target-audience')
- `message` - Текст вопроса
- `type` - Тип вопроса (text, single, multi)
- `placeholder` - Подсказка для текстового поля
- `order` - Порядок отображения
- `briefTypeId` - Связь с BriefType
- `options` - Связь с BriefQuestionOption (для single/multi типов)

### BriefQuestionOption (Варианты ответов)

Варианты ответов для вопросов типа single/multi.

**Поля:**
- `id` - UUID
- `value` - Значение варианта
- `text` - Текст варианта
- `questionId` - Связь с BriefQuestion

## Использование

### Получение всех категорий услуг

```typescript
import { getAllServiceCategories } from '@/lib/services-helpers'

const categories = await getAllServiceCategories()
// Возвращает все категории с подкатегориями и элементами
```

### Получение подкатегорий по категории

```typescript
import { getSubcategoriesByCategory } from '@/lib/services-helpers'

const subcategories = await getSubcategoriesByCategory('graphic')
// Возвращает все подкатегории для категории 'graphic'
```

### Расчет стоимости

```typescript
import { calculatePrice } from '@/lib/services-helpers'

const price = await calculatePrice(
  ['graphic', 'ui-ux'], // Категории
  5, // Количество элементов
  'company' // Тип клиента
)
// Возвращает рассчитанную стоимость
```

### Получение бриф-вопросов

```typescript
import { getBriefTypeBySlug } from '@/lib/services-helpers'

const briefType = await getBriefTypeBySlug('brandbook')
// Возвращает тип брифа со всеми вопросами и вариантами ответов
```

### Получение всех типов брифов

```typescript
import { getAllBriefTypes } from '@/lib/services-helpers'

const briefTypes = await getAllBriefTypes()
// Возвращает все типы брифов с вопросами
```

## Связи между моделями

```
ServiceCategory (1) ──→ (N) ServiceSubcategory
ServiceSubcategory (1) ──→ (N) ServiceItem
ServiceCategory (1) ──→ (1) Pricing
BriefType (1) ──→ (N) BriefQuestion
BriefQuestion (1) ──→ (N) BriefQuestionOption
```

## Seed данные

После применения схемы к базе данных, выполните:

```bash
npm run prisma:seed-services
```

Это заполнит базу данных:
- 2 типа клиентов
- 33 категории услуг
- 196 подкатегорий
- 196 элементов услуг
- 23 типа брифов
- 273 вопроса
- 430 вариантов ответов

## Статистика

- **Категории услуг**: 33
- **Подкатегории**: 196
- **Элементы услуг**: 196
- **Типы клиентов**: 2
- **Типы брифов**: 23
- **Вопросы брифов**: 273
- **Варианты ответов**: 430
