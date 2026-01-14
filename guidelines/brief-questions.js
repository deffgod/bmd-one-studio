// Brief questions configuration
const briefQuestions = {
    'logobook': [
        { key: 'project-name', message: '📖 **1. Название проекта**\n\nНазвание проекта:', type: 'text', placeholder: 'Введите название проекта' },
        { key: 'project-description', message: '📝 **2. Описание проекта**\n\nLogobook - это книга, посвященная сборнику логотипов. Опишите ваш проект:', type: 'text', placeholder: 'Опишите проект' },
        { key: 'project-goals', message: '🎯 **3. Цель проекта**\n\nЧто вы хотите достичь с помощью проекта?', type: 'text', placeholder: 'Опишите цели проекта' },
        { key: 'target-audience', message: '👥 **4. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Опишите целевую аудиторию' },
        { key: 'book-format', message: '📐 **5. Основные характеристики книги**\n\nКакой формат книги?', type: 'single', options: [
            { value: 'a4', text: 'А4' },
            { value: 'a3', text: 'А3' },
            { value: 'custom', text: 'Другой формат' }
        ]},
        { key: 'book-volume', message: '📄 Предполагаемый объем книги:', type: 'single', options: [
            { value: '200', text: '200 страниц' },
            { value: '250', text: '250 страниц' },
            { value: '300', text: '300 страниц' },
            { value: 'custom', text: 'Другой объем' }
        ]},
        { key: 'logo-requirements', message: '🎨 **6. Требования к разработке логотипа книги**\n\nОпишите требования к логотипу:', type: 'text', placeholder: 'Опишите требования' },
        { key: 'style-preferences', message: '💎 **7. Предпочтения по стилю и эстетике**\n\nКакой стиль предпочтителен?', type: 'multi', options: [
            { value: 'minimalist', text: 'Минималистичный' },
            { value: 'modern', text: 'Современный' },
            { value: 'clean-lines', text: 'Чистые линии' },
            { value: 'graphic-text', text: 'Сочетание графики и текста' }
        ]},
        { key: 'additional-requirements', message: '📋 **8. Дополнительные требования**\n\nЕсть ли особые требования?', type: 'text', placeholder: 'Опишите дополнительные требования' },
        { key: 'timeline', message: '⏰ **9. Сроки**\n\nКакие сроки выполнения проекта?', type: 'single', options: [
            { value: '1-2', text: '1-2 месяца' },
            { value: '3-4', text: '3-4 месяца' },
            { value: '5-6', text: '5-6 месяцев' },
            { value: '6+', text: '6+ месяцев' }
        ]},
        { key: 'budget', message: '💰 **10. Бюджет**\n\nУкажите ваш бюджет:', type: 'single', options: [
            { value: '50k', text: 'До 50,000 ₽' },
            { value: '50k-100k', text: '50,000 - 100,000 ₽' },
            { value: '100k-200k', text: '100,000 - 200,000 ₽' },
            { value: '200k+', text: '200,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **11. Контактная информация**\n\nУкажите ваши контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'brandbook': [
        { key: 'company-name', message: '🏢 **1. Компания/Бренд**\n\nНазвание компании/бренда:', type: 'text', placeholder: 'Введите название' },
        { key: 'company-description', message: '📝 Краткое описание деятельности:', type: 'single', options: [
            { value: 'tech', text: '💻 IT и технологии' },
            { value: 'finance', text: '💰 Финансы и банкинг' },
            { value: 'retail', text: '🛒 Розничная торговля' },
            { value: 'healthcare', text: '🏥 Здравоохранение' },
            { value: 'education', text: '📚 Образование' },
            { value: 'real-estate', text: '🏠 Недвижимость' },
            { value: 'food', text: '🍔 Рестораны и еда' },
            { value: 'fashion', text: '👗 Мода и стиль' },
            { value: 'entertainment', text: '🎬 Развлечения' },
            { value: 'other', text: '📝 Другое (опишу вручную)' }
        ]},
        { key: 'target-audience', message: '👥 Целевая аудитория и рынок:', type: 'multi', options: [
            { value: 'b2b', text: '🏢 B2B (бизнес для бизнеса)' },
            { value: 'b2c', text: '👤 B2C (бизнес для потребителей)' },
            { value: 'young', text: '🎓 Молодежь (18-30 лет)' },
            { value: 'middle', text: '💼 Средний возраст (30-50 лет)' },
            { value: 'senior', text: '👴 Зрелая аудитория (50+ лет)' },
            { value: 'premium', text: '💎 Премиум сегмент' },
            { value: 'mass', text: '👥 Массовый рынок' },
            { value: 'niche', text: '🎯 Нишевая аудитория' }
        ]},
        { key: 'project-goals', message: '🎯 **2. Цели проекта**\n\nЧто вы хотите достичь с помощью брендбука?', type: 'multi', options: [
            { value: 'brand-recognition', text: '🎯 Повысить узнаваемость бренда' },
            { value: 'unify-style', text: '🎨 Унифицировать визуальный стиль' },
            { value: 'launch', text: '🚀 Запуск нового бренда' },
            { value: 'rebrand', text: '🔄 Ребрендинг' },
            { value: 'expand', text: '📈 Расширение на новые рынки' },
            { value: 'professional', text: '💼 Повысить профессиональный имидж' },
            { value: 'differentiate', text: '⭐ Выделиться среди конкурентов' }
        ]},
        { key: 'brand-messages', message: '💬 Какие основные сообщения, эмоции и ассоциации вы хотели бы передать?', type: 'text', placeholder: 'Опишите сообщения' },
        { key: 'brand-style', message: '🎨 Какой стиль и настроение предпочтительны?', type: 'multi', options: [
            { value: 'serious', text: 'Серьезный' },
            { value: 'playful', text: 'Игривый' },
            { value: 'corporate', text: 'Корпоративный' },
            { value: 'modern', text: 'Современный' }
        ]},
        { key: 'existing-branding', message: '📋 **3. Информация о существующем брендинге**\n\nЕсть ли существующий бренд?', type: 'single', options: [
            { value: 'yes', text: '✅ Да, есть' },
            { value: 'no', text: '❌ Нет' }
        ]},
        { key: 'branding-elements', message: '🎨 Опишите основные элементы идентичности:', type: 'text', placeholder: 'Логотип, цвета, шрифты и т.д.', condition: { key: 'existing-branding', value: 'yes' }},
        { key: 'logo-status', message: '🖼️ **4. Логотип**\n\nЕсть ли у вас логотип?', type: 'single', options: [
            { value: 'yes', text: '✅ Да, есть' },
            { value: 'no', text: '❌ Нет, нужно создать' }
        ]},
        { key: 'color-palette', message: '🎨 **5. Цветовая палитра**\n\nЕсть ли предпочтения по цветам?', type: 'multi', options: [
            { value: 'dark', text: '🌑 Темные тона' },
            { value: 'bright', text: '🌈 Яркие цвета' },
            { value: 'pastel', text: '🌸 Пастельные тона' },
            { value: 'monochrome', text: '⚫ Монохром' },
            { value: 'blue', text: '🔵 Синие оттенки' },
            { value: 'green', text: '🟢 Зеленые оттенки' },
            { value: 'red', text: '🔴 Красные оттенки' },
            { value: 'yellow', text: '🟡 Желтые оттенки' },
            { value: 'purple', text: '🟣 Фиолетовые оттенки' },
            { value: 'custom', text: '🎨 Другая палитра (опишу вручную)' }
        ]},
        { key: 'typography', message: '✍️ **6. Типографика**\n\nЕсть ли предпочтения по шрифтам?', type: 'multi', options: [
            { value: 'serif', text: 'Serif (с засечками)' },
            { value: 'sans-serif', text: 'Sans-serif (без засечек)' },
            { value: 'script', text: 'Script (рукописный)' },
            { value: 'display', text: 'Display (декоративный)' },
            { value: 'monospace', text: 'Monospace (моноширинный)' },
            { value: 'modern', text: 'Современный' },
            { value: 'classic', text: 'Классический' },
            { value: 'minimalist', text: 'Минималистичный' },
            { value: 'no-preference', text: 'Нет предпочтений' }
        ]},
        { key: 'graphic-elements', message: '🎨 **7. Графические элементы**\n\nКакие графические элементы нужны?', type: 'text', placeholder: 'Паттерны, текстуры, иллюстрации и т.д.' },
        { key: 'tone-style', message: '💭 **8. Тональность и стиль**\n\nОпределите желаемую тональность:', type: 'single', options: [
            { value: 'serious', text: 'Серьезный' },
            { value: 'playful', text: 'Игривый' },
            { value: 'corporate', text: 'Корпоративный' },
            { value: 'modern', text: 'Современный' }
        ]},
        { key: 'brand-application', message: '📱 **9. Применение бренда**\n\nГде будет использоваться брендбук?', type: 'multi', options: [
            { value: 'print', text: 'Печатные материалы' },
            { value: 'web', text: 'Веб-сайт' },
            { value: 'social', text: 'Социальные медиа' },
            { value: 'packaging', text: 'Упаковка' }
        ]},
        { key: 'additional-requirements', message: '📋 **10. Дополнительные требования**\n\nЕсть ли особые требования?', type: 'text', placeholder: 'Опишите требования' },
        { key: 'timeline', message: '⏰ **11. Временные рамки и бюджет**\n\nКакие сроки?', type: 'single', options: [
            { value: '1-2', text: '1-2 месяца' },
            { value: '3-4', text: '3-4 месяца' },
            { value: '5-6', text: '5-6 месяцев' },
            { value: '6+', text: '6+ месяцев' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '100k', text: 'До 100,000 ₽' },
            { value: '100k-200k', text: '100,000 - 200,000 ₽' },
            { value: '200k-500k', text: '200,000 - 500,000 ₽' },
            { value: '500k+', text: '500,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **12. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'corporate-site': [
        { key: 'company-name', message: '🏢 **1. Компания**\n\nНазвание компании:', type: 'text', placeholder: 'Введите название' },
        { key: 'company-description', message: '📝 Краткое описание деятельности:', type: 'single', options: [
            { value: 'tech', text: '💻 IT и технологии' },
            { value: 'finance', text: '💰 Финансы и банкинг' },
            { value: 'retail', text: '🛒 Розничная торговля' },
            { value: 'healthcare', text: '🏥 Здравоохранение' },
            { value: 'education', text: '📚 Образование' },
            { value: 'real-estate', text: '🏠 Недвижимость' },
            { value: 'food', text: '🍔 Рестораны и еда' },
            { value: 'fashion', text: '👗 Мода и стиль' },
            { value: 'entertainment', text: '🎬 Развлечения' },
            { value: 'other', text: '📝 Другое (опишу вручную)' }
        ]},
        { key: 'target-audience', message: '👥 Целевая аудитория и рынок:', type: 'multi', options: [
            { value: 'b2b', text: '🏢 B2B (бизнес для бизнеса)' },
            { value: 'b2c', text: '👤 B2C (бизнес для потребителей)' },
            { value: 'young', text: '🎓 Молодежь (18-30 лет)' },
            { value: 'middle', text: '💼 Средний возраст (30-50 лет)' },
            { value: 'senior', text: '👴 Зрелая аудитория (50+ лет)' },
            { value: 'premium', text: '💎 Премиум сегмент' },
            { value: 'mass', text: '👥 Массовый рынок' },
            { value: 'niche', text: '🎯 Нишевая аудитория' }
        ]},
        { key: 'project-goals', message: '🎯 **2. Цели проекта**\n\nЧто вы хотите достичь с помощью сайта?', type: 'multi', options: [
            { value: 'brand-presentation', text: '🎨 Презентация бренда' },
            { value: 'lead-generation', text: '📞 Генерация лидов' },
            { value: 'sales', text: '💰 Продажи онлайн' },
            { value: 'info', text: '📋 Информирование клиентов' },
            { value: 'support', text: '🛟 Поддержка клиентов' },
            { value: 'recruitment', text: '👥 Рекрутинг' },
            { value: 'partnerships', text: '🤝 Поиск партнеров' }
        ]},
        { key: 'site-functions', message: '⚙️ Какие основные функции должен предоставлять сайт?', type: 'multi', options: [
            { value: 'info', text: 'Информация о компании' },
            { value: 'products', text: 'Продукты/услуги' },
            { value: 'news', text: 'Новости' },
            { value: 'contacts', text: 'Контакты' },
            { value: 'blog', text: 'Блог' }
        ]},
        { key: 'design-style', message: '🎨 **3. Дизайн и стиль**\n\nЖелаемый стиль сайта:', type: 'single', options: [
            { value: 'modern', text: 'Современный' },
            { value: 'professional', text: 'Профессиональный' },
            { value: 'minimalist', text: 'Минималистический' },
            { value: 'corporate', text: 'Корпоративный' }
        ]},
        { key: 'color-preferences', message: '🎨 Есть ли предпочтения по цветам?', type: 'text', placeholder: 'Опишите цветовую палитру' },
        { key: 'site-structure', message: '📋 **4. Структура и навигация**\n\nОсновные разделы сайта:', type: 'text', placeholder: 'Перечислите разделы' },
        { key: 'content', message: '📄 **5. Контент**\n\nКакой контент будет на сайте?', type: 'text', placeholder: 'Опишите контент' },
        { key: 'functionality', message: '⚙️ **6. Функциональность**\n\nНеобходимые функции:', type: 'multi', options: [
            { value: 'forms', text: 'Формы обратной связи' },
            { value: 'cms', text: 'CMS система' },
            { value: 'social', text: 'Интеграция с соцсетями' },
            { value: 'search', text: 'Поиск' }
        ]},
        { key: 'resources', message: '💾 **7. Ресурсы**\n\nЕсть ли хостинг и домен?', type: 'single', options: [
            { value: 'yes', text: '✅ Да, есть' },
            { value: 'no', text: '❌ Нет, нужна помощь' }
        ]},
        { key: 'responsive-seo', message: '📱 **8. Адаптивность и SEO**\n\nТребования:', type: 'multi', options: [
            { value: 'responsive', text: 'Адаптивный дизайн' },
            { value: 'seo', text: 'SEO оптимизация' }
        ]},
        { key: 'timeline', message: '⏰ **9. Временные рамки и бюджет**\n\nКакие сроки?', type: 'single', options: [
            { value: '1-2', text: '1-2 месяца' },
            { value: '3-4', text: '3-4 месяца' },
            { value: '5-6', text: '5-6 месяцев' },
            { value: '6+', text: '6+ месяцев' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '200k', text: 'До 200,000 ₽' },
            { value: '200k-500k', text: '200,000 - 500,000 ₽' },
            { value: '500k-1m', text: '500,000 - 1,000,000 ₽' },
            { value: '1m+', text: '1,000,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **10. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'landing': [
        { key: 'landing-goal', message: '🎯 **1. Цель лендинга**\n\nЧто вы хотите достичь?', type: 'single', options: [
            { value: 'leads', text: 'Сбор контактов' },
            { value: 'sales', text: 'Продажи продукта/услуги' },
            { value: 'clients', text: 'Привлечение клиентов' },
            { value: 'other', text: 'Другое' }
        ]},
        { key: 'target-audience', message: '👥 **2. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Возраст, пол, интересы и т.д.' },
        { key: 'unique-offer', message: '⭐ **3. Уникальное предложение**\n\nЧто делает вашу продукцию/услугу уникальной?', type: 'text', placeholder: 'Опишите преимущества' },
        { key: 'design-style', message: '🎨 **4. Дизайн и стиль**\n\nЖелаемый стиль:', type: 'single', options: [
            { value: 'modern', text: 'Современный' },
            { value: 'minimalist', text: 'Минималистический' },
            { value: 'playful', text: 'Игривый' },
            { value: 'professional', text: 'Профессиональный' }
        ]},
        { key: 'structure', message: '📋 **5. Структура и содержание**\n\nОсновные блоки лендинга:', type: 'text', placeholder: 'Заголовок, преимущества, форма и т.д.' },
        { key: 'cta', message: '🎯 **6. Вызов к действию (Call-to-Action)**\n\nКакое действие должны совершить посетители?', type: 'single', options: [
            { value: 'form', text: 'Заполнить форму' },
            { value: 'purchase', text: 'Совершить покупку' },
            { value: 'call', text: 'Запросить звонок' },
            { value: 'other', text: 'Другое' }
        ]},
        { key: 'responsive', message: '📱 **7. Адаптивность**\n\nНужна адаптивная версия?', type: 'single', options: [
            { value: 'yes', text: '✅ Да' },
            { value: 'no', text: '❌ Нет' }
        ]},
        { key: 'resources', message: '💾 **8. Ресурсы**\n\nЕсть ли изображения, видео?', type: 'text', placeholder: 'Опишите доступные ресурсы' },
        { key: 'timeline', message: '⏰ **9. Временные рамки и бюджет**\n\nКакие сроки?', type: 'single', options: [
            { value: '1-2w', text: '1-2 недели' },
            { value: '3-4w', text: '3-4 недели' },
            { value: '1-2m', text: '1-2 месяца' },
            { value: '2m+', text: '2+ месяца' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '50k', text: 'До 50,000 ₽' },
            { value: '50k-100k', text: '50,000 - 100,000 ₽' },
            { value: '100k-200k', text: '100,000 - 200,000 ₽' },
            { value: '200k+', text: '200,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **10. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'online-store': [
        { key: 'company-name', message: '🏢 **1. Компания**\n\nНазвание компании:', type: 'text', placeholder: 'Введите название' },
        { key: 'company-description', message: '📝 Описание деятельности:', type: 'text', placeholder: 'Опишите деятельность' },
        { key: 'target-audience', message: '👥 Целевая аудитория:', type: 'text', placeholder: 'Опишите аудиторию' },
        { key: 'project-goals', message: '🎯 **2. Цели проекта**\n\nЧто вы хотите достичь?', type: 'text', placeholder: 'Опишите цели' },
        { key: 'product-types', message: '📦 **3. Типы продуктов/услуг**\n\nКакие продукты будут представлены?', type: 'text', placeholder: 'Опишите продукты' },
        { key: 'design-style', message: '🎨 **4. Дизайн и стиль**\n\nЖелаемый стиль:', type: 'single', options: [
            { value: 'modern', text: 'Современный' },
            { value: 'minimalist', text: 'Минималистический' },
            { value: 'playful', text: 'Игривый' }
        ]},
        { key: 'site-structure', message: '📋 **5. Структура и навигация**\n\nОсновные разделы:', type: 'text', placeholder: 'Перечислите разделы' },
        { key: 'functionality', message: '⚙️ **6. Функциональность**\n\nНеобходимые функции:', type: 'multi', options: [
            { value: 'products', text: 'Управление продуктами' },
            { value: 'payment', text: 'Система оплаты' },
            { value: 'delivery', text: 'Доставка' },
            { value: 'account', text: 'Аккаунты клиентов' },
            { value: 'reviews', text: 'Отзывы и рейтинги' }
        ]},
        { key: 'responsive-seo', message: '📱 **7. Адаптивность и SEO**\n\nТребования:', type: 'multi', options: [
            { value: 'responsive', text: 'Адаптивный дизайн' },
            { value: 'seo', text: 'SEO оптимизация' }
        ]},
        { key: 'integrations', message: '🔗 **8. Интеграции**\n\nНужны ли интеграции?', type: 'text', placeholder: 'Опишите необходимые интеграции' },
        { key: 'security', message: '🔒 **9. Безопасность**\n\nТребования к безопасности:', type: 'text', placeholder: 'Опишите требования' },
        { key: 'timeline', message: '⏰ **10. Временные рамки и бюджет**\n\nКакие сроки?', type: 'single', options: [
            { value: '2-3m', text: '2-3 месяца' },
            { value: '4-6m', text: '4-6 месяцев' },
            { value: '6m+', text: '6+ месяцев' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '500k', text: 'До 500,000 ₽' },
            { value: '500k-1m', text: '500,000 - 1,000,000 ₽' },
            { value: '1m-2m', text: '1,000,000 - 2,000,000 ₽' },
            { value: '2m+', text: '2,000,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **11. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'mobile-app': [
        { key: 'company-name', message: '🏢 **1. Компания**\n\nНазвание компании:', type: 'text', placeholder: 'Введите название' },
        { key: 'app-goal', message: '🎯 **2. Цель приложения**\n\nЧто вы хотите достичь?', type: 'text', placeholder: 'Опишите цели' },
        { key: 'target-audience', message: '👥 **3. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Возраст, пол, интересы' },
        { key: 'functionality', message: '⚙️ **4. Основные функции**\n\nКакие функции должны быть?', type: 'multi', options: [
            { value: 'auth', text: 'Авторизация' },
            { value: 'search', text: 'Поиск и фильтры' },
            { value: 'purchases', text: 'Покупки' },
            { value: 'notifications', text: 'Уведомления' },
            { value: 'social', text: 'Социальные функции' }
        ]},
        { key: 'design-style', message: '🎨 **5. Дизайн и интерфейс**\n\nЖелаемый стиль:', type: 'single', options: [
            { value: 'modern', text: 'Современный' },
            { value: 'minimalist', text: 'Минималистический' },
            { value: 'playful', text: 'Игривый' }
        ]},
        { key: 'platforms', message: '📱 **6. Платформы**\n\nДля каких платформ?', type: 'multi', options: [
            { value: 'ios', text: 'iOS' },
            { value: 'android', text: 'Android' },
            { value: 'both', text: 'Обе платформы' }
        ]},
        { key: 'integrations', message: '🔗 **7. Интеграции**\n\nНужны ли интеграции?', type: 'text', placeholder: 'Опишите интеграции' },
        { key: 'security', message: '🔒 **8. Безопасность**\n\nТребования к безопасности:', type: 'text', placeholder: 'Опишите требования' },
        { key: 'timeline', message: '⏰ **9. Временные рамки и бюджет**\n\nКакие сроки?', type: 'single', options: [
            { value: '3-4m', text: '3-4 месяца' },
            { value: '5-6m', text: '5-6 месяцев' },
            { value: '6m+', text: '6+ месяцев' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '500k', text: 'До 500,000 ₽' },
            { value: '500k-1m', text: '500,000 - 1,000,000 ₽' },
            { value: '1m-2m', text: '1,000,000 - 2,000,000 ₽' },
            { value: '2m+', text: '2,000,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **10. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'promo-video': [
        { key: 'company-name', message: '🏢 **1. Компания**\n\nНазвание компании:', type: 'text', placeholder: 'Введите название' },
        { key: 'video-goal', message: '🎯 **2. Цель промо-видео**\n\nЧто вы хотите достичь?', type: 'text', placeholder: 'Опишите цели' },
        { key: 'target-audience', message: '👥 **3. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Возраст, пол, интересы' },
        { key: 'concept', message: '💡 **4. Идея и концепция**\n\nОсновная идея видео:', type: 'text', placeholder: 'Опишите идею' },
        { key: 'script', message: '📝 **5. Сценарий**\n\nОсновные моменты сценария:', type: 'text', placeholder: 'Опишите сценарий' },
        { key: 'duration', message: '⏱️ **6. Длительность и формат**\n\nДлительность видео:', type: 'single', options: [
            { value: '15-30s', text: '15-30 секунд' },
            { value: '30-60s', text: '30-60 секунд' },
            { value: '1-2m', text: '1-2 минуты' },
            { value: '2m+', text: '2+ минуты' }
        ]},
        { key: 'format', message: '📐 Формат видео:', type: 'single', options: [
            { value: 'horizontal', text: 'Горизонтальный' },
            { value: 'vertical', text: 'Вертикальный' },
            { value: 'square', text: 'Квадратный' }
        ]},
        { key: 'editing', message: '🎬 **7. Монтаж и эффекты**\n\nПредпочтения по монтажу:', type: 'text', placeholder: 'Опишите предпочтения' },
        { key: 'colors', message: '🎨 **8. Цветовая палитра**\n\nПредпочтения по цветам:', type: 'text', placeholder: 'Опишите цветовую палитру' },
        { key: 'voiceover', message: '🎤 **9. Текст и голосовое сопровождение**\n\nНужен ли голос за кадром?', type: 'single', options: [
            { value: 'yes', text: '✅ Да' },
            { value: 'no', text: '❌ Нет' }
        ]},
        { key: 'timeline', message: '⏰ **10. Временные рамки и бюджет**\n\nКакие сроки?', type: 'single', options: [
            { value: '1-2w', text: '1-2 недели' },
            { value: '3-4w', text: '3-4 недели' },
            { value: '1-2m', text: '1-2 месяца' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '100k', text: 'До 100,000 ₽' },
            { value: '100k-200k', text: '100,000 - 200,000 ₽' },
            { value: '200k-500k', text: '200,000 - 500,000 ₽' },
            { value: '500k+', text: '500,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **11. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'motion-design': [
        { key: 'project-name', message: '📝 **1. Название проекта**\n\nНазвание:', type: 'text', placeholder: 'Введите название' },
        { key: 'project-description', message: '📄 **2. Описание проекта**\n\nОпишите проект:', type: 'text', placeholder: 'Опишите проект' },
        { key: 'project-goals', message: '🎯 **3. Цель проекта**\n\nЧто вы хотите достичь?', type: 'text', placeholder: 'Опишите цели' },
        { key: 'target-audience', message: '👥 **4. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Опишите аудиторию' },
        { key: 'style', message: '🎨 **5. Стиль и эстетика**\n\nПредпочтительный стиль:', type: 'single', options: [
            { value: 'minimalist', text: 'Минималистичный' },
            { value: 'realistic', text: 'Реалистичный' },
            { value: 'abstract', text: 'Абстрактный' }
        ]},
        { key: 'elements', message: '🎬 **6. Элементы моушн-дизайна**\n\nКакие элементы нужны?', type: 'multi', options: [
            { value: 'logos', text: 'Логотипы' },
            { value: 'titles', text: 'Заголовки' },
            { value: 'transitions', text: 'Переходы' },
            { value: 'icons', text: 'Иконки' },
            { value: 'graphics', text: 'Графики' }
        ]},
        { key: 'technical', message: '⚙️ **7. Технические требования**\n\nФормат и разрешение:', type: 'text', placeholder: 'Опишите требования' },
        { key: 'duration', message: '⏱️ **8. Длительность и скорость**\n\nДлительность анимации:', type: 'text', placeholder: 'В секундах или минутах' },
        { key: 'speed', message: '⚡ Скорость анимации:', type: 'single', options: [
            { value: 'fast', text: 'Быстрая' },
            { value: 'medium', text: 'Средняя' },
            { value: 'slow', text: 'Медленная' }
        ]},
        { key: 'music', message: '🎵 **9. Музыка и звук**\n\nНужна ли музыка?', type: 'single', options: [
            { value: 'yes', text: '✅ Да' },
            { value: 'no', text: '❌ Нет' }
        ]},
        { key: 'additional', message: '📋 **10. Дополнительные требования**\n\nОсобые требования:', type: 'text', placeholder: 'Опишите требования' },
        { key: 'timeline', message: '⏰ **11. Сроки**\n\nЖелаемый срок:', type: 'single', options: [
            { value: '1-2w', text: '1-2 недели' },
            { value: '3-4w', text: '3-4 недели' },
            { value: '1-2m', text: '1-2 месяца' }
        ]},
        { key: 'budget', message: '💰 **12. Бюджет**\n\nУкажите бюджет:', type: 'single', options: [
            { value: '50k', text: 'До 50,000 ₽' },
            { value: '50k-100k', text: '50,000 - 100,000 ₽' },
            { value: '100k-200k', text: '100,000 - 200,000 ₽' },
            { value: '200k+', text: '200,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **13. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'smm-branding': [
        { key: 'company-name', message: '🏢 **1. Компания**\n\nНазвание компании:', type: 'text', placeholder: 'Введите название' },
        { key: 'goal', message: '🎯 **2. Цель графического оформления**\n\nЧто вы хотите достичь?', type: 'text', placeholder: 'Опишите цели' },
        { key: 'target-audience', message: '👥 **3. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Опишите аудиторию' },
        { key: 'style', message: '🎨 **4. Стиль и настроение**\n\nЖелаемый стиль:', type: 'single', options: [
            { value: 'modern', text: 'Современный' },
            { value: 'minimalist', text: 'Минималистический' },
            { value: 'playful', text: 'Игривый' }
        ]},
        { key: 'logo', message: '🖼️ **5. Логотип и брендинг**\n\nЕсть ли существующий логотип?', type: 'single', options: [
            { value: 'yes', text: '✅ Да' },
            { value: 'no', text: '❌ Нет' }
        ]},
        { key: 'visual-elements', message: '🎨 **6. Визуальные элементы**\n\nКакие элементы нужны?', type: 'text', placeholder: 'Иконки, фоны, паттерны' },
        { key: 'content-types', message: '📱 **7. Типы контента**\n\nКакие типы контента?', type: 'multi', options: [
            { value: 'posts', text: 'Текстовые посты' },
            { value: 'images', text: 'Изображения' },
            { value: 'videos', text: 'Видео' },
            { value: 'stories', text: 'Истории' }
        ]},
        { key: 'timeline', message: '⏰ **8. Временные рамки и бюджет**\n\nКакие сроки?', type: 'single', options: [
            { value: '1-2w', text: '1-2 недели' },
            { value: '3-4w', text: '3-4 недели' },
            { value: '1-2m', text: '1-2 месяца' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '50k', text: 'До 50,000 ₽' },
            { value: '50k-100k', text: '50,000 - 100,000 ₽' },
            { value: '100k+', text: '100,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **9. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'graphic-banner': [
        { key: 'company-name', message: '🏢 **1. Компания**\n\nНазвание компании:', type: 'text', placeholder: 'Введите название' },
        { key: 'banner-goal', message: '🎯 **2. Цель графического баннера**\n\nЧто вы хотите достичь?', type: 'text', placeholder: 'Опишите цели' },
        { key: 'target-audience', message: '👥 **3. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Опишите аудиторию' },
        { key: 'size', message: '📐 **4. Размер и расположение**\n\nРазмеры баннера:', type: 'text', placeholder: 'Например: 728x90, 300x250' },
        { key: 'style', message: '🎨 **5. Стиль и настроение**\n\nЖелаемый стиль:', type: 'single', options: [
            { value: 'modern', text: 'Современный' },
            { value: 'playful', text: 'Игривый' },
            { value: 'minimalist', text: 'Минималистический' }
        ]},
        { key: 'message', message: '💬 **6. Сообщение и визуальные элементы**\n\nОсновное сообщение:', type: 'text', placeholder: 'Опишите сообщение' },
        { key: 'text', message: '📝 **7. Текст**\n\nТекст для баннера:', type: 'text', placeholder: 'Введите текст' },
        { key: 'timeline', message: '⏰ **8. Временные рамки и бюджет**\n\nКакие сроки?', type: 'single', options: [
            { value: '1w', text: '1 неделя' },
            { value: '2w', text: '2 недели' },
            { value: '1m', text: '1 месяц' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '10k', text: 'До 10,000 ₽' },
            { value: '10k-30k', text: '10,000 - 30,000 ₽' },
            { value: '30k+', text: '30,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **9. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'whitepaper': [
        { key: 'company-name', message: '🏢 **1. Компания**\n\nНазвание компании:', type: 'text', placeholder: 'Введите название' },
        { key: 'company-description', message: '📝 Описание деятельности:', type: 'text', placeholder: 'Опишите деятельность' },
        { key: 'whitepaper-goal', message: '🎯 **2. Цель Whitepaper**\n\nЧто вы хотите достичь?', type: 'text', placeholder: 'Опишите цели' },
        { key: 'target-audience', message: '👥 **3. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Инвесторы, эксперты и т.д.' },
        { key: 'structure', message: '📋 **4. Структура и содержание**\n\nОсновные разделы:', type: 'text', placeholder: 'Опишите структуру' },
        { key: 'style', message: '📄 **5. Стиль и формат**\n\nЖелаемый стиль:', type: 'single', options: [
            { value: 'professional', text: 'Профессиональный' },
            { value: 'technical', text: 'Технический' },
            { value: 'concise', text: 'Лаконичный' }
        ]},
        { key: 'tone', message: '💭 **6. Тон и голос**\n\nПредпочтительный тон:', type: 'single', options: [
            { value: 'formal', text: 'Формальный' },
            { value: 'confident', text: 'Уверенный' },
            { value: 'simple', text: 'Простой и понятный' }
        ]},
        { key: 'research', message: '🔬 **7. Исследования и ссылки**\n\nКакие исследования использовать?', type: 'text', placeholder: 'Опишите исследования' },
        { key: 'timeline', message: '⏰ **8. Временные рамки и бюджет**\n\nКакие сроки?', type: 'single', options: [
            { value: '1-2m', text: '1-2 месяца' },
            { value: '3-4m', text: '3-4 месяца' },
            { value: '4m+', text: '4+ месяца' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '100k', text: 'До 100,000 ₽' },
            { value: '100k-200k', text: '100,000 - 200,000 ₽' },
            { value: '200k+', text: '200,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **9. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'pitch-deck': [
        { key: 'company-name', message: '🏢 **1. Компания**\n\nНазвание компании:', type: 'text', placeholder: 'Введите название' },
        { key: 'company-description', message: '📝 Описание деятельности:', type: 'text', placeholder: 'Опишите деятельность' },
        { key: 'pitch-goal', message: '🎯 **2. Цель Pitch Deck**\n\nЧто вы хотите достичь?', type: 'text', placeholder: 'Опишите цели' },
        { key: 'target-audience', message: '👥 **3. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Инвесторы, партнеры и т.д.' },
        { key: 'structure', message: '📋 **4. Структура и содержание**\n\nОсновные разделы:', type: 'text', placeholder: 'Проблема, решение, бизнес-модель и т.д.' },
        { key: 'design', message: '🎨 **5. Дизайн и визуальные элементы**\n\nЖелаемый стиль:', type: 'single', options: [
            { value: 'professional', text: 'Профессиональный' },
            { value: 'modern', text: 'Современный' },
            { value: 'minimalist', text: 'Минималистический' }
        ]},
        { key: 'text-style', message: '📝 **6. Текст и язык**\n\nСтиль текста:', type: 'single', options: [
            { value: 'brief', text: 'Краткий' },
            { value: 'persuasive', text: 'Убедительный' },
            { value: 'simple', text: 'Простой и понятный' }
        ]},
        { key: 'timeline', message: '⏰ **7. Временные рамки и бюджет**\n\nКакие сроки?', type: 'single', options: [
            { value: '2-3w', text: '2-3 недели' },
            { value: '1m', text: '1 месяц' },
            { value: '1-2m', text: '1-2 месяца' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '50k', text: 'До 50,000 ₽' },
            { value: '50k-100k', text: '50,000 - 100,000 ₽' },
            { value: '100k+', text: '100,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **8. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'corporate-presentation': [
        { key: 'company-name', message: '🏢 **1. Компания**\n\nНазвание компании:', type: 'text', placeholder: 'Введите название' },
        { key: 'presentation-goal', message: '🎯 **2. Цель презентации**\n\nЧто вы хотите достичь?', type: 'text', placeholder: 'Опишите цели' },
        { key: 'target-audience', message: '👥 **3. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Партнеры, инвесторы и т.д.' },
        { key: 'structure', message: '📋 **4. Структура и содержание**\n\nОсновные разделы:', type: 'text', placeholder: 'О компании, продуктах, команде и т.д.' },
        { key: 'design', message: '🎨 **5. Дизайн и визуальные элементы**\n\nЖелаемый стиль:', type: 'single', options: [
            { value: 'professional', text: 'Профессиональный' },
            { value: 'modern', text: 'Современный' },
            { value: 'corporate', text: 'Корпоративный' }
        ]},
        { key: 'materials', message: '📊 **6. Презентационные материалы**\n\nКакие материалы нужны?', type: 'text', placeholder: 'Слайды, графики, таблицы' },
        { key: 'timeline', message: '⏰ **7. Временные рамки и бюджет**\n\nКакие сроки?', type: 'single', options: [
            { value: '1-2w', text: '1-2 недели' },
            { value: '3-4w', text: '3-4 недели' },
            { value: '1-2m', text: '1-2 месяца' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '50k', text: 'До 50,000 ₽' },
            { value: '50k-100k', text: '50,000 - 100,000 ₽' },
            { value: '100k+', text: '100,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **8. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'training-guide': [
        { key: 'company-name', message: '🏢 **1. Компания**\n\nНазвание компании:', type: 'text', placeholder: 'Введите название' },
        { key: 'target-audience', message: '👥 **2. Целевая аудитория**\n\nКто будет использовать гайдлайн?', type: 'text', placeholder: 'Сотрудники, клиенты и т.д.' },
        { key: 'guide-goal', message: '🎯 **3. Цель обучающего гайдлайна**\n\nЧто вы хотите достичь?', type: 'text', placeholder: 'Опишите цели' },
        { key: 'topics', message: '📚 **4. Темы и содержание**\n\nОсновные темы:', type: 'text', placeholder: 'Перечислите темы' },
        { key: 'structure', message: '📋 **5. Структура и формат**\n\nЖелаемая структура:', type: 'text', placeholder: 'Опишите структуру' },
        { key: 'format', message: '📄 Формат:', type: 'single', options: [
            { value: 'document', text: 'Электронный документ' },
            { value: 'web', text: 'Веб-страница' },
            { value: 'video', text: 'Видео' },
            { value: 'combined', text: 'Комбинированный' }
        ]},
        { key: 'design', message: '🎨 **6. Дизайн и визуальные элементы**\n\nЖелаемый стиль:', type: 'single', options: [
            { value: 'corporate', text: 'Корпоративный' },
            { value: 'modern', text: 'Современный' },
            { value: 'simple', text: 'Простой' }
        ]},
        { key: 'tone', message: '💭 **7. Тон и стиль текста**\n\nЖелаемый тон:', type: 'single', options: [
            { value: 'formal', text: 'Формальный' },
            { value: 'clear', text: 'Понятный' },
            { value: 'simple', text: 'Простой' }
        ]},
        { key: 'timeline', message: '⏰ **8. Временные рамки и бюджет**\n\nКакие сроки?', type: 'single', options: [
            { value: '2-3w', text: '2-3 недели' },
            { value: '1m', text: '1 месяц' },
            { value: '1-2m', text: '1-2 месяца' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '50k', text: 'До 50,000 ₽' },
            { value: '50k-100k', text: '50,000 - 100,000 ₽' },
            { value: '100k+', text: '100,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **9. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'telegram-bot': [
        { key: 'company-name', message: '🏢 **1. Компания**\n\nНазвание компании:', type: 'text', placeholder: 'Введите название' },
        { key: 'target-audience', message: '👥 **2. Целевая аудитория**\n\nКто будет использовать бота?', type: 'text', placeholder: 'Клиенты, пользователи и т.д.' },
        { key: 'functionality', message: '⚙️ **3. Функциональность**\n\nОсновные функции:', type: 'multi', options: [
            { value: 'info', text: 'Получение информации' },
            { value: 'orders', text: 'Обработка заказов' },
            { value: 'registration', text: 'Регистрация пользователей' },
            { value: 'support', text: 'Поддержка' }
        ]},
        { key: 'design', message: '🎨 **4. Интерфейс и дизайн**\n\nЖелаемый стиль:', type: 'single', options: [
            { value: 'modern', text: 'Современный' },
            { value: 'simple', text: 'Простой' },
            { value: 'corporate', text: 'Корпоративный' }
        ]},
        { key: 'integrations', message: '🔗 **5. Интеграции**\n\nНужны ли интеграции?', type: 'text', placeholder: 'Опишите интеграции' },
        { key: 'logic', message: '🧠 **6. Логика и алгоритмы**\n\nОпишите логику работы:', type: 'text', placeholder: 'Опишите логику' },
        { key: 'security', message: '🔒 **7. Безопасность**\n\nТребования к безопасности:', type: 'text', placeholder: 'Опишите требования' },
        { key: 'testing', message: '🧪 **8. Тестирование и развертывание**\n\nТребования к тестированию:', type: 'text', placeholder: 'Опишите требования' },
        { key: 'timeline', message: '⏰ **9. Временные рамки и бюджет**\n\nКакие сроки?', type: 'single', options: [
            { value: '1-2m', text: '1-2 месяца' },
            { value: '3-4m', text: '3-4 месяца' },
            { value: '4m+', text: '4+ месяца' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '100k', text: 'До 100,000 ₽' },
            { value: '100k-200k', text: '100,000 - 200,000 ₽' },
            { value: '200k+', text: '200,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **10. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'telegram-stickers': [
        { key: 'company-name', message: '🏢 **1. Компания/Бренд**\n\nНазвание:', type: 'text', placeholder: 'Введите название' },
        { key: 'target-audience', message: '👥 **2. Целевая аудитория**\n\nКто будет использовать стикеры?', type: 'text', placeholder: 'Клиенты, сотрудники и т.д.' },
        { key: 'theme', message: '🎨 **3. Тематика и концепция**\n\nТематика стикеров:', type: 'text', placeholder: 'Опишите тематику' },
        { key: 'count', message: '🔢 Количество стикеров:', type: 'single', options: [
            { value: '8', text: '8 стикеров' },
            { value: '16', text: '16 стикеров' },
            { value: '24', text: '24 стикера' },
            { value: 'custom', text: 'Другое количество' }
        ]},
        { key: 'style', message: '🎨 **4. Дизайн и стиль**\n\nЖелаемый стиль:', type: 'single', options: [
            { value: 'cartoon', text: 'Карикатурный' },
            { value: 'minimalist', text: 'Минималистичный' },
            { value: 'realistic', text: 'Реалистичный' }
        ]},
        { key: 'emotions', message: '😊 **5. Эмоции и выражения**\n\nКакие эмоции должны быть?', type: 'text', placeholder: 'Опишите эмоции' },
        { key: 'format', message: '📐 **6. Формат и технические требования**\n\nФормат:', type: 'single', options: [
            { value: 'png', text: 'PNG' },
            { value: 'gif', text: 'GIF' }
        ]},
        { key: 'licensing', message: '📜 **7. Лицензирование и права**\n\nТребования к лицензированию:', type: 'text', placeholder: 'Опишите требования' },
        { key: 'timeline', message: '⏰ **8. Временные рамки и бюджет**\n\nКакие сроки?', type: 'single', options: [
            { value: '1-2w', text: '1-2 недели' },
            { value: '3-4w', text: '3-4 недели' },
            { value: '1m', text: '1 месяц' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '30k', text: 'До 30,000 ₽' },
            { value: '30k-50k', text: '30,000 - 50,000 ₽' },
            { value: '50k+', text: '50,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **9. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'package-design': [
        { key: 'product-name', message: '📦 **1. Название продукта**\n\nНазвание:', type: 'text', placeholder: 'Введите название' },
        { key: 'target-audience', message: '👥 **2. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Опишите аудиторию' },
        { key: 'brand', message: '🏷️ **3. Бренд и идентичность**\n\nОпишите бренд:', type: 'text', placeholder: 'Ценности, миссия, идентичность' },
        { key: 'package-goal', message: '🎯 **4. Цель упаковки**\n\nОсновная цель:', type: 'text', placeholder: 'Опишите цель' },
        { key: 'style', message: '🎨 **5. Стиль и эстетика**\n\nЖелаемый стиль:', type: 'single', options: [
            { value: 'minimalist', text: 'Минималистичный' },
            { value: 'elegant', text: 'Элегантный' },
            { value: 'bright', text: 'Яркий' }
        ]},
        { key: 'info-elements', message: '📋 **6. Информационные элементы**\n\nКакие элементы должны быть?', type: 'text', placeholder: 'Название, логотип, описание и т.д.' },
        { key: 'size', message: '📐 **7. Размер и формат**\n\nРазмеры упаковки:', type: 'text', placeholder: 'Опишите размеры' },
        { key: 'format', message: '📦 Формат:', type: 'single', options: [
            { value: 'box', text: 'Коробка' },
            { value: 'bag', text: 'Пакет' },
            { value: 'can', text: 'Банка' },
            { value: 'other', text: 'Другое' }
        ]},
        { key: 'competitors', message: '🔍 **8. Конкурентная среда**\n\nКак выделиться среди конкурентов?', type: 'text', placeholder: 'Опишите' },
        { key: 'timeline', message: '⏰ **9. Бюджет и временные рамки**\n\nКакие сроки?', type: 'single', options: [
            { value: '2-3w', text: '2-3 недели' },
            { value: '1m', text: '1 месяц' },
            { value: '1-2m', text: '1-2 месяца' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '50k', text: 'До 50,000 ₽' },
            { value: '50k-100k', text: '50,000 - 100,000 ₽' },
            { value: '100k+', text: '100,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **10. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'plastic-surgeon-site': [
        { key: 'surgeon-name', message: '👨‍⚕️ **1. Введение**\n\nИмя и звание хирурга:', type: 'text', placeholder: 'Введите имя и звание' },
        { key: 'specialization', message: '🏥 Специализация и опыт:', type: 'text', placeholder: 'Опишите специализацию' },
        { key: 'site-goal', message: '🎯 Цель создания сайта:', type: 'text', placeholder: 'Опишите цель' },
        { key: 'target-audience', message: '👥 **2. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Мужчины, женщины, возраст' },
        { key: 'services', message: '💉 Услуги и процедуры:', type: 'text', placeholder: 'Перечислите услуги' },
        { key: 'site-structure', message: '📋 **3. Структура сайта**\n\nОсновные разделы:', type: 'text', placeholder: 'Главная, Обо мне, Услуги и т.д.' },
        { key: 'design', message: '🎨 **4. Дизайн и визуальная идентичность**\n\nЖелаемый стиль:', type: 'single', options: [
            { value: 'modern', text: 'Современный' },
            { value: 'professional', text: 'Профессиональный' },
            { value: 'trustworthy', text: 'Доверительный' }
        ]},
        { key: 'services-detail', message: '💉 **5. Услуги и процедуры**\n\nПодробное описание услуг:', type: 'text', placeholder: 'Опишите каждую услугу' },
        { key: 'portfolio', message: '📸 **6. Примеры работ**\n\nЕсть ли примеры работ?', type: 'single', options: [
            { value: 'yes', text: '✅ Да' },
            { value: 'no', text: '❌ Нет' }
        ]},
        { key: 'testimonials', message: '💬 **7. Отзывы пациентов**\n\nЕсть ли отзывы?', type: 'single', options: [
            { value: 'yes', text: '✅ Да' },
            { value: 'no', text: '❌ Нет' }
        ]},
        { key: 'contact', message: '📞 **8. Контактная информация**\n\nКонтактные данные:', type: 'text', placeholder: 'Телефон, email, адрес' },
        { key: 'timeline', message: '⏰ **9. Бюджет и временные рамки**\n\nКакие сроки?', type: 'single', options: [
            { value: '1-2m', text: '1-2 месяца' },
            { value: '3-4m', text: '3-4 месяца' },
            { value: '4m+', text: '4+ месяца' }
        ]},
        { key: 'budget', message: '💰 Укажите ваш бюджет:', type: 'single', options: [
            { value: '100k', text: 'До 100,000 ₽' },
            { value: '100k-200k', text: '100,000 - 200,000 ₽' },
            { value: '200k+', text: '200,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'competitors', message: '🔍 **10. Конкуренты и примеры**\n\nОсновные конкуренты:', type: 'text', placeholder: 'Перечислите конкурентов' },
        { key: 'contact-info', message: '📞 **11. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'brand-character': [
        { key: 'project-name', message: '📝 **1. Название проекта**\n\nНазвание:', type: 'text', placeholder: 'Введите название' },
        { key: 'project-description', message: '📄 **2. Описание проекта**\n\nОпишите проект:', type: 'text', placeholder: 'Опишите проект' },
        { key: 'project-goals', message: '🎯 **3. Цель проекта**\n\nЧто вы хотите достичь?', type: 'text', placeholder: 'Опишите цели' },
        { key: 'target-audience', message: '👥 **4. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Опишите аудиторию' },
        { key: 'character-age', message: '👤 **5. Характеристики персонажа**\n\nВозраст персонажа:', type: 'text', placeholder: 'Укажите возраст' },
        { key: 'character-gender', message: '⚧️ Пол персонажа:', type: 'single', options: [
            { value: 'male', text: 'Мужской' },
            { value: 'female', text: 'Женский' },
            { value: 'neutral', text: 'Полонейтральный' }
        ]},
        { key: 'appearance', message: '👔 Внешность:', type: 'text', placeholder: 'Опишите внешность' },
        { key: 'personality', message: '💭 Характер и личность:', type: 'text', placeholder: 'Опишите характер' },
        { key: 'tasks', message: '📋 Задачи и роли:', type: 'text', placeholder: 'Опишите задачи' },
        { key: 'style', message: '🎨 **6. Стиль и эстетика**\n\nПредпочтительный стиль:', type: 'single', options: [
            { value: 'realistic', text: 'Реалистичный' },
            { value: 'abstract', text: 'Абстрактный' },
            { value: 'cartoon', text: 'Мультяшный' }
        ]},
        { key: 'usage', message: '📱 **7. Использование персонажа**\n\nГде будет использоваться?', type: 'multi', options: [
            { value: 'ads', text: 'Рекламные кампании' },
            { value: 'website', text: 'Сайт компании' },
            { value: 'social', text: 'Социальные сети' },
            { value: 'packaging', text: 'Упаковка продуктов' }
        ]},
        { key: 'format', message: '📐 **8. Дополнительные требования**\n\nФормат предоставления:', type: 'single', options: [
            { value: 'vector', text: 'Векторный формат' },
            { value: '3d', text: '3D-модель' },
            { value: 'illustration', text: 'Иллюстрация' }
        ]},
        { key: 'timeline', message: '⏰ **9. Сроки**\n\nЖелаемый срок:', type: 'single', options: [
            { value: '2-3w', text: '2-3 недели' },
            { value: '1m', text: '1 месяц' },
            { value: '1-2m', text: '1-2 месяца' }
        ]},
        { key: 'budget', message: '💰 **10. Бюджет**\n\nУкажите бюджет:', type: 'single', options: [
            { value: '50k', text: 'До 50,000 ₽' },
            { value: '50k-100k', text: '50,000 - 100,000 ₽' },
            { value: '100k+', text: '100,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'contact-info', message: '📞 **11. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'brand-audit': [
        { key: 'project-name', message: '📝 **1. Название проекта**\n\nНазвание:', type: 'text', placeholder: 'Введите название' },
        { key: 'project-description', message: '📄 **2. Описание проекта**\n\nОпишите проект:', type: 'text', placeholder: 'Опишите проект' },
        { key: 'project-goals', message: '🎯 **3. Цель проекта**\n\nЧто вы хотите достичь?', type: 'text', placeholder: 'Опишите цели' },
        { key: 'target-audience', message: '👥 **4. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Опишите аудиторию' },
        { key: 'current-elements', message: '🎨 **5. Анализ графического оформления**\n\nТекущие элементы оформления:', type: 'text', placeholder: 'Логотипы, цвета, шрифты и т.д.' },
        { key: 'style-analysis', message: '💎 **6. Оценка стиля компании**\n\nТекущий стиль компании:', type: 'text', placeholder: 'Опишите текущий стиль' },
        { key: 'recommendations', message: '💡 **7. Рекомендации и стратегия**\n\nКакие улучшения нужны?', type: 'text', placeholder: 'Опишите рекомендации' },
        { key: 'budget', message: '💰 **8. Бюджет**\n\nУкажите бюджет:', type: 'single', options: [
            { value: '50k', text: 'До 50,000 ₽' },
            { value: '50k-100k', text: '50,000 - 100,000 ₽' },
            { value: '100k+', text: '100,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'timeline', message: '⏰ **9. Сроки**\n\nЖелаемый срок:', type: 'single', options: [
            { value: '2-3w', text: '2-3 недели' },
            { value: '1m', text: '1 месяц' },
            { value: '1-2m', text: '1-2 месяца' }
        ]},
        { key: 'contact-info', message: '📞 **10. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'website-audit': [
        { key: 'project-name', message: '📝 **1. Название проекта**\n\nНазвание:', type: 'text', placeholder: 'Введите название' },
        { key: 'project-description', message: '📄 **2. Описание проекта**\n\nОпишите проект:', type: 'text', placeholder: 'Опишите проект' },
        { key: 'project-goals', message: '🎯 **3. Цель проекта**\n\nЧто вы хотите достичь?', type: 'text', placeholder: 'Опишите цели' },
        { key: 'target-audience', message: '👥 **4. Целевая аудитория**\n\nОпишите целевую аудиторию:', type: 'text', placeholder: 'Опишите аудиторию' },
        { key: 'website-analysis', message: '🌐 **5. Анализ веб-сайта**\n\nТекущее состояние сайта:', type: 'text', placeholder: 'Опишите текущее состояние' },
        { key: 'functionality', message: '⚙️ **6. Оценка функциональности**\n\nПроблемы с функциональностью:', type: 'text', placeholder: 'Опишите проблемы' },
        { key: 'recommendations', message: '💡 **7. Рекомендации и стратегия**\n\nКакие улучшения нужны?', type: 'text', placeholder: 'Опишите рекомендации' },
        { key: 'budget', message: '💰 **8. Бюджет**\n\nУкажите бюджет:', type: 'single', options: [
            { value: '50k', text: 'До 50,000 ₽' },
            { value: '50k-100k', text: '50,000 - 100,000 ₽' },
            { value: '100k+', text: '100,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'timeline', message: '⏰ **9. Сроки**\n\nЖелаемый срок:', type: 'single', options: [
            { value: '2-3w', text: '2-3 недели' },
            { value: '1m', text: '1 месяц' },
            { value: '1-2m', text: '1-2 месяца' }
        ]},
        { key: 'contact-info', message: '📞 **10. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    '3d-model': [
        { key: 'project-goal', message: '🎯 **1. Цель проекта**\n\nДля чего нужна 3D модель?', type: 'text', placeholder: 'Игра, архитектура, прототип и т.д.' },
        { key: 'requirements', message: '📋 **2. Требования к модели**\n\nКакие требования?', type: 'text', placeholder: 'Точность, детализация, текстуры' },
        { key: 'source-data', message: '📊 **3. Исходные данные**\n\nКакие данные есть?', type: 'text', placeholder: 'Чертежи, фотографии, сканы' },
        { key: 'timeline', message: '⏰ **4. Сроки**\n\nЖелаемый срок:', type: 'single', options: [
            { value: '1-2w', text: '1-2 недели' },
            { value: '3-4w', text: '3-4 недели' },
            { value: '1-2m', text: '1-2 месяца' }
        ]},
        { key: 'budget', message: '💰 **5. Бюджет**\n\nУкажите бюджет:', type: 'single', options: [
            { value: '50k', text: 'До 50,000 ₽' },
            { value: '50k-100k', text: '50,000 - 100,000 ₽' },
            { value: '100k+', text: '100,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'communication', message: '💬 **6. Коммуникация**\n\nКак общаться?', type: 'single', options: [
            { value: 'email', text: 'Email' },
            { value: 'messenger', text: 'Мессенджеры' },
            { value: 'video', text: 'Видеоконференции' }
        ]},
        { key: 'formats', message: '📐 **7. Форматы**\n\nВ каких форматах нужна модель?', type: 'multi', options: [
            { value: 'obj', text: '.obj' },
            { value: 'fbx', text: '.fbx' },
            { value: 'stl', text: '.stl' },
            { value: 'other', text: 'Другие форматы' }
        ]},
        { key: 'additional', message: '📋 **8. Дополнительные требования**\n\nОсобые требования:', type: 'text', placeholder: 'Опишите требования' },
        { key: 'contact-info', message: '📞 **9. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ],
    'nft': [
        { key: 'project-name', message: '📝 **1. Название проекта**\n\nНазвание:', type: 'text', placeholder: 'Введите название' },
        { key: 'project-description', message: '📄 **2. Описание проекта**\n\nОпишите проект:', type: 'text', placeholder: 'Опишите проект' },
        { key: 'project-goals', message: '🎯 **3. Цель проекта**\n\nЧто вы хотите достичь?', type: 'text', placeholder: 'Опишите цели' },
        { key: 'nft-description', message: '🖼️ **4. Описание NFT**\n\nХарактеристики NFT:', type: 'text', placeholder: 'Тип контента, размеры, разрешение' },
        { key: 'design', message: '🎨 **5. Дизайн и визуальное оформление**\n\nПредпочтения по дизайну:', type: 'text', placeholder: 'Стиль, цвета, композиция' },
        { key: 'functionality', message: '⚙️ **6. Функциональность**\n\nКакие функции нужны?', type: 'text', placeholder: 'Видео, аудио, анимация и т.д.' },
        { key: 'protection', message: '🔒 **7. Авторская защита**\n\nТребования к защите:', type: 'text', placeholder: 'Опишите требования' },
        { key: 'platforms', message: '🌐 **8. Платформы и маркетплейсы**\n\nНа каких платформах размещать?', type: 'text', placeholder: 'Перечислите платформы' },
        { key: 'budget', message: '💰 **9. Бюджет**\n\nУкажите бюджет:', type: 'single', options: [
            { value: '50k', text: 'До 50,000 ₽' },
            { value: '50k-100k', text: '50,000 - 100,000 ₽' },
            { value: '100k+', text: '100,000+ ₽' },
            { value: 'discuss', text: 'Обсудим' }
        ]},
        { key: 'timeline', message: '⏰ **10. Сроки**\n\nЖелаемый срок:', type: 'single', options: [
            { value: '2-3w', text: '2-3 недели' },
            { value: '1m', text: '1 месяц' },
            { value: '1-2m', text: '1-2 месяца' }
        ]},
        { key: 'contact-info', message: '📞 **11. Контактная информация**\n\nУкажите контактные данные:', type: 'text', placeholder: 'Имя, email, телефон' }
    ]
};
