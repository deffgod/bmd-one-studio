// Studio Services Database for Brief Generation
const studioServices = {
    categories: [
        {
            id: 'design',
            name: 'Design',
            nameRu: 'Дизайн',
            services: [
                { id: 'brandbook', name: 'Брендбук', nameEn: 'Brand book' },
                { id: 'branding', name: 'Брендинг', nameEn: 'Branding' },
                { id: 'identity', name: 'Айдентика', nameEn: 'Identity' },
                { id: 'brand-portal', name: 'Бренд портал', nameEn: 'Brand portal' },
                { id: 'logotype', name: 'Логотипы', nameEn: 'Logos' },
                { id: 'logobook', name: 'Логобук', nameEn: 'Logobook' },
                { id: 'logobundle', name: 'Логобандл', nameEn: 'Logobundle' },
                { id: 'clothing-branding', name: 'Брендинг одежды', nameEn: 'Clothing branding' },
                { id: 'product-branding', name: 'Продуктовый Брендинг', nameEn: 'Product Branding' },
                { id: 'smm-design', name: 'Дизайн для SMM', nameEn: 'Design for SMM' },
                { id: 'pitchdeck', name: 'Питчдек', nameEn: 'Pitchdeck' },
                { id: 'whitepaper', name: 'Whitepaper', nameEn: 'Whitepaper' },
                { id: 'presentation', name: 'Презентация', nameEn: 'Presentation' }
            ]
        },
        {
            id: 'web-dev',
            name: 'Web Development',
            nameRu: 'Сайты',
            services: [
                { id: 'image-site', name: 'Имиджевый', nameEn: 'Image' },
                { id: 'corporate-site', name: 'Корпоративный', nameEn: 'Corporate' },
                { id: 'landing', name: 'Лендинг', nameEn: 'Landing page' },
                { id: 'online-store', name: 'Интернет-магазин', nameEn: 'Online store' },
                { id: 'news-blog', name: 'Новостной блог', nameEn: 'News blog' },
                { id: 'turnkey-site', name: 'Сайт под ключ (тильда/самописный)', nameEn: 'Turnkey website (tilde/custom)' },
                { id: 'site-design', name: 'Дизайн сайта (Figma)', nameEn: 'Website design (Figma)' },
                { id: 'graphic-content', name: 'Графический контент для сайта', nameEn: 'Graphic content for the site' },
                { id: 'domain-hosting', name: 'Домен/хостинг/первичное SEO', nameEn: 'Domain/hosting/primary SEO' },
                { id: 'automation', name: 'Автоматизация процессов', nameEn: 'Process automation' },
                { id: 'maintenance', name: 'Ведение и наполнение', nameEn: 'Maintaining and filling' },
                { id: 'training', name: 'Обучение сотрудников', nameEn: 'Employee training' }
            ]
        },
        {
            id: 'apps-dev',
            name: 'Apps Development',
            nameRu: 'Мобильные приложения',
            services: [
                { id: 'ios-android', name: 'iOS/ android', nameEn: 'iOS/ android' },
                { id: 'smartphones-tablets', name: 'Смартфоны/планшеты', nameEn: 'Smartphones/tablets' },
                { id: 'app-design', name: 'Дизайн приложения', nameEn: 'Application design' },
                { id: 'interactive-prototype', name: 'Интерактивный прототип', nameEn: 'Interactive prototype' },
                { id: 'tech-stack', name: 'Kotlin/swift/Flutter/React native', nameEn: 'Kotlin/swift/Flutter/React native' },
                { id: 'store-publication', name: 'Оформление и публикация в сторы', nameEn: 'Design and publication in stories' }
            ]
        },
        {
            id: 'video-prod',
            name: 'Video Production',
            nameRu: 'Видеопродакшн',
            services: [
                { id: 'filming-editing', name: 'Съемка/монтаж/продакшн/постпродакшн', nameEn: 'Filming/editing/production/post-production' },
                { id: '3d-modeling', name: '3д моделинг', nameEn: '3D modeling' },
                { id: 'motion-design', name: 'Моушн дизайн', nameEn: 'Motion design' },
                { id: 'script-writing', name: 'Написание сценария', nameEn: 'Script writing' },
                { id: 'voice-acting', name: 'Озвучка', nameEn: 'Voice acting' },
                { id: 'soundtracks', name: 'Создание саундтреков', nameEn: 'Soundtrack creation' },
                { id: 'signature-sounds', name: 'Создание фирменных звуков', nameEn: 'Creation of signature sounds' }
            ]
        },
        {
            id: 'nft-art',
            name: 'NFT Art',
            nameRu: 'NFT',
            services: [
                { id: 'nft-creation', name: 'Создание NFT', nameEn: 'NFT creation' },
                { id: 'flat-3d', name: 'Flat / 3D', nameEn: 'Flat / 3D' },
                { id: 'static-animation', name: 'Static / Animation', nameEn: 'Static / Animation' },
                { id: 'nft-promotion', name: 'Продвижение', nameEn: 'Promotion' },
                { id: 'marketplace-help', name: 'Помощь в добавлении на маркетплейсы', nameEn: 'Help in adding to marketplaces' }
            ]
        },
        {
            id: 'sound-prod',
            name: 'Sound Production',
            nameRu: 'Саундпродакшн',
            services: [
                { id: 'music-for-video', name: 'Написание музыки под видео', nameEn: 'Writing music for videos' },
                { id: 'soundtracks-writing', name: 'Написание саундтреков', nameEn: 'Writing soundtracks' },
                { id: 'sound-library', name: 'Написание библиотеки звуков', nameEn: 'Writing a sound library' }
            ]
        },
        {
            id: 'promotion',
            name: 'Promotion & Marketing',
            nameRu: 'Продвижение и маркетинг',
            services: [
                { id: 'search-engines', name: 'Добавление в поисковые системы', nameEn: 'Adding to search engines' },
                { id: 'cmc-coingecko', name: 'Добавление на CMC, Coingecko', nameEn: 'Add to CMC, Coingecko' },
                { id: 'exchange-listing', name: 'Помощь в листинге на биржи', nameEn: 'Assistance in listing on exchanges' },
                { id: 'ama-sessions', name: 'Организация АМА сессий', nameEn: 'Organization of AMA sessions' },
                { id: 'advisors-selection', name: 'Помощь в подборе эдвайзеров', nameEn: 'Assistance in selecting advisors' },
                { id: 'recruitment', name: 'Помощь в подборе сотрудников', nameEn: 'Assistance in recruiting employees' },
                { id: 'airdrop-launch', name: 'Помощь в запуске Airdrop', nameEn: 'Help launching Airdrop' },
                { id: 'ad-purchase', name: 'Помощь в закупке рекламы', nameEn: 'Assistance in purchasing advertising' },
                { id: 'investors-search', name: 'Помощь в поиске инвесторов', nameEn: 'Help in finding investors' }
            ]
        },
        {
            id: 'crypto-start',
            name: 'Crypto-start Package',
            nameRu: 'Пакет крипто-старт для Fintech стартапов',
            services: [
                { id: 'whitepaper-creation', name: 'Создание whitepaper', nameEn: 'Creation of whitepaper' },
                { id: 'pitch-deck-creation', name: 'Создание pitch deck', nameEn: 'Creating a pitch deck' },
                { id: 'website-creation', name: 'Создание сайта', nameEn: 'Website creation' },
                { id: 'smm-registration', name: 'Оформление SMM', nameEn: 'SMM registration' },
                { id: 'smm-content', name: 'Контент для SMM', nameEn: 'Content for SMM' },
                { id: 'promo-video-creation', name: 'Создание промо-видео', nameEn: 'Promotional video creation' },
                { id: 'cmc-gecko-add', name: 'Добавление на кмк и геко', nameEn: 'Adding to kmk and geko' },
                { id: 'first-listing', name: 'Первый листинг', nameEn: 'First listing' },
                { id: 'gitbook-creation', name: 'Создание и оформление git book', nameEn: 'Creation and design of git book' },
                { id: 'airdrop-launch-pkg', name: 'Запуск airdrop', nameEn: 'Launch airdrop' },
                { id: 'news-writing', name: 'Написание новостей', nameEn: 'News writing' },
                { id: 'translations', name: 'Переводы на другие языки', nameEn: 'Translations into other languages' },
                { id: 'advisors-selection-pkg', name: 'Подбор эдвайзеров', nameEn: 'Selection of advisors' },
                { id: 'cross-promo', name: 'Кросс-промо и коллаборации', nameEn: 'Cross-promotion and collaborations' },
                { id: 'automation-setup', name: 'Настройка автоматизации', nameEn: 'Automation setup' },
                { id: 'recruitment-training', name: 'Подбор и обучение сотрудников', nameEn: 'Recruitment and training of employees' }
            ]
        }
    ]
};

// Function to generate brief questions for a specific service
function generateServiceBriefQuestions(serviceId, categoryId) {
    const category = studioServices.categories.find(c => c.id === categoryId);
    if (!category) return null;
    
    const service = category.services.find(s => s.id === serviceId);
    if (!service) return null;
    
    // Base questions for all services
    const baseQuestions = [
        {
            key: 'service-name',
            message: `📋 **Бриф для услуги: ${service.name}**\n\nДавайте соберем информацию о вашем проекте.\n\n**1. Название проекта/компании**\n\nКак называется ваш проект или компания?`,
            type: 'text',
            placeholder: 'Введите название проекта или компании'
        },
        {
            key: 'project-goals',
            message: '🎯 **2. Цели проекта**\n\nКакие цели вы хотите достичь с помощью этой услуги?',
            type: 'text',
            placeholder: 'Опишите основные цели проекта'
        },
        {
            key: 'target-audience',
            message: '👥 **3. Целевая аудитория**\n\nКто ваша целевая аудитория?',
            type: 'text',
            placeholder: 'Опишите целевую аудиторию (возраст, интересы, потребности)'
        },
        {
            key: 'timeline',
            message: '⏰ **4. Сроки**\n\nКакие сроки реализации проекта?',
            type: 'single',
            options: [
                { value: 'asap', text: 'Как можно скорее' },
                { value: '1-month', text: 'В течение месяца' },
                { value: '2-3-months', text: '2-3 месяца' },
                { value: '3-6-months', text: '3-6 месяцев' },
                { value: '6+months', text: '6+ месяцев' },
                { value: 'discuss', text: 'Обсудим' }
            ]
        },
        {
            key: 'budget',
            message: '💰 **5. Бюджет**\n\nКакой бюджет вы планируете на проект?',
            type: 'single',
            options: [
                { value: 'discuss', text: 'Обсудим' },
                { value: 'under-100k', text: 'До 100 000 ₽' },
                { value: '100k-300k', text: '100 000 - 300 000 ₽' },
                { value: '300k-500k', text: '300 000 - 500 000 ₽' },
                { value: '500k-1m', text: '500 000 - 1 000 000 ₽' },
                { value: '1m+', text: '1 000 000+ ₽' }
            ]
        },
        {
            key: 'additional-requirements',
            message: '📝 **6. Дополнительные требования**\n\nЕсть ли какие-то особые требования или пожелания к проекту?',
            type: 'text',
            placeholder: 'Опишите дополнительные требования (необязательно)',
            optional: true
        },
        {
            key: 'contact-preference',
            message: '📞 **7. Предпочтительный способ связи**\n\nКак с вами лучше связаться?',
            type: 'single',
            options: [
                { value: 'telegram', text: 'Telegram' },
                { value: 'email', text: 'Email' },
                { value: 'phone', text: 'Телефон' },
                { value: 'any', text: 'Любой удобный способ' }
            ]
        }
    ];
    
    // Category-specific questions
    const categorySpecificQuestions = {
        'design': [
            {
                key: 'design-style',
                message: '🎨 **Стиль дизайна**\n\nКакой стиль дизайна вы предпочитаете?',
                type: 'multi',
                options: [
                    { value: 'modern', text: 'Современный' },
                    { value: 'minimalist', text: 'Минималистический' },
                    { value: 'corporate', text: 'Корпоративный' },
                    { value: 'creative', text: 'Креативный' },
                    { value: 'luxury', text: 'Премиум/Люкс' },
                    { value: 'other', text: 'Другое' }
                ]
            },
            {
                key: 'color-preferences',
                message: '🌈 **Цветовые предпочтения**\n\nЕсть ли предпочтения по цветовой палитре?',
                type: 'text',
                placeholder: 'Опишите цветовые предпочтения (необязательно)',
                optional: true
            }
        ],
        'web-dev': [
            {
                key: 'platform-preference',
                message: '💻 **Платформа**\n\nНа какой платформе планируете разместить сайт?',
                type: 'single',
                options: [
                    { value: 'tilda', text: 'Tilda' },
                    { value: 'wordpress', text: 'WordPress' },
                    { value: 'custom', text: 'Самописный' },
                    { value: 'other', text: 'Другое' }
                ]
            },
            {
                key: 'functionality',
                message: '⚙️ **Функциональность**\n\nКакие функции должны быть на сайте?',
                type: 'multi',
                options: [
                    { value: 'contact-form', text: 'Форма обратной связи' },
                    { value: 'online-payment', text: 'Онлайн оплата' },
                    { value: 'catalog', text: 'Каталог товаров/услуг' },
                    { value: 'blog', text: 'Блог' },
                    { value: 'multilang', text: 'Многоязычность' },
                    { value: 'cms', text: 'Система управления контентом' },
                    { value: 'other', text: 'Другое' }
                ]
            }
        ],
        'apps-dev': [
            {
                key: 'platform',
                message: '📱 **Платформа**\n\nДля каких платформ нужно приложение?',
                type: 'multi',
                options: [
                    { value: 'ios', text: 'iOS' },
                    { value: 'android', text: 'Android' },
                    { value: 'both', text: 'Обе платформы' }
                ]
            },
            {
                key: 'tech-stack-preference',
                message: '🔧 **Технологический стек**\n\nЕсть ли предпочтения по технологиям?',
                type: 'single',
                options: [
                    { value: 'native', text: 'Нативные (Kotlin/Swift)' },
                    { value: 'flutter', text: 'Flutter' },
                    { value: 'react-native', text: 'React Native' },
                    { value: 'no-preference', text: 'Нет предпочтений' }
                ]
            }
        ],
        'video-prod': [
            {
                key: 'video-type',
                message: '🎬 **Тип видео**\n\nКакой тип видео вам нужен?',
                type: 'multi',
                options: [
                    { value: 'promo', text: 'Промо-видео' },
                    { value: 'commercial', text: 'Рекламный ролик' },
                    { value: 'corporate', text: 'Корпоративное видео' },
                    { value: 'tutorial', text: 'Обучающее видео' },
                    { value: 'motion', text: 'Motion дизайн' },
                    { value: 'other', text: 'Другое' }
                ]
            },
            {
                key: 'video-duration',
                message: '⏱️ **Длительность**\n\nКакая планируемая длительность видео?',
                type: 'single',
                options: [
                    { value: '15-30s', text: '15-30 секунд' },
                    { value: '30-60s', text: '30-60 секунд' },
                    { value: '1-2min', text: '1-2 минуты' },
                    { value: '2-5min', text: '2-5 минут' },
                    { value: '5+min', text: '5+ минут' }
                ]
            }
        ],
        'nft-art': [
            {
                key: 'nft-type',
                message: '🎨 **Тип NFT**\n\nКакой тип NFT вам нужен?',
                type: 'single',
                options: [
                    { value: 'flat', text: 'Flat (2D)' },
                    { value: '3d', text: '3D' },
                    { value: 'animation', text: 'Анимация' },
                    { value: 'collection', text: 'Коллекция' }
                ]
            },
            {
                key: 'collection-size',
                message: '📊 **Размер коллекции**\n\nСколько NFT в коллекции?',
                type: 'text',
                placeholder: 'Укажите количество (если применимо)',
                optional: true
            }
        ],
        'sound-prod': [
            {
                key: 'sound-type',
                message: '🎵 **Тип звука**\n\nКакой тип звука вам нужен?',
                type: 'multi',
                options: [
                    { value: 'music', text: 'Музыка' },
                    { value: 'soundtrack', text: 'Саундтрек' },
                    { value: 'sound-effects', text: 'Звуковые эффекты' },
                    { value: 'voice-over', text: 'Голосовое сопровождение' },
                    { value: 'library', text: 'Библиотека звуков' }
                ]
            },
            {
                key: 'music-style',
                message: '🎶 **Стиль музыки**\n\nКакой стиль музыки предпочитаете?',
                type: 'text',
                placeholder: 'Опишите стиль (необязательно)',
                optional: true
            }
        ],
        'promotion': [
            {
                key: 'promotion-goals',
                message: '🎯 **Цели продвижения**\n\nКакие цели продвижения?',
                type: 'multi',
                options: [
                    { value: 'awareness', text: 'Повышение узнаваемости' },
                    { value: 'traffic', text: 'Увеличение трафика' },
                    { value: 'conversions', text: 'Увеличение конверсий' },
                    { value: 'listing', text: 'Листинг на бирже' },
                    { value: 'community', text: 'Рост сообщества' },
                    { value: 'other', text: 'Другое' }
                ]
            },
            {
                key: 'current-status',
                message: '📊 **Текущий статус проекта**\n\nНа какой стадии находится проект?',
                type: 'single',
                options: [
                    { value: 'idea', text: 'Идея' },
                    { value: 'development', text: 'В разработке' },
                    { value: 'launch', text: 'Запуск' },
                    { value: 'growth', text: 'Рост' }
                ]
            }
        ],
        'crypto-start': [
            {
                key: 'project-stage',
                message: '🚀 **Стадия проекта**\n\nНа какой стадии находится ваш проект?',
                type: 'single',
                options: [
                    { value: 'idea', text: 'Идея/Концепция' },
                    { value: 'early-dev', text: 'Ранняя разработка' },
                    { value: 'pre-launch', text: 'Перед запуском' },
                    { value: 'launch', text: 'Запуск' }
                ]
            },
            {
                key: 'priority-services',
                message: '⭐ **Приоритетные услуги**\n\nКакие услуги из пакета наиболее приоритетны?',
                type: 'multi',
                options: [
                    { value: 'whitepaper', text: 'Whitepaper' },
                    { value: 'pitch-deck', text: 'Pitch Deck' },
                    { value: 'website', text: 'Сайт' },
                    { value: 'smm', text: 'SMM' },
                    { value: 'video', text: 'Промо-видео' },
                    { value: 'listing', text: 'Листинг' },
                    { value: 'all', text: 'Все услуги пакета' }
                ]
            }
        ]
    };
    
    // Get category-specific questions
    const specificQuestions = categorySpecificQuestions[categoryId] || [];
    
    // Insert category-specific questions after base question 3 (target-audience)
    const questions = [
        ...baseQuestions.slice(0, 3),
        ...specificQuestions,
        ...baseQuestions.slice(3)
    ];
    
    return questions;
}
