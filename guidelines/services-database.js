// База данных услуг и категорий на основе Request Options.csv

// Словарь переводов для элементов
const translations = {
    // Категории
    'Marketing & advertising': 'Маркетинг и реклама',
    'Motion Design': 'Моушн-дизайн',
    'Art and illustration': 'Искусство и иллюстрация',
    'Graphic Design': 'Графический дизайн',
    'UI/UX Design': 'UI/UX дизайн',
    'Web Development': 'Веб-разработка',
    'TG bots': 'Telegram боты',
    'Telegram Bot Development': 'Разработка Telegram ботов',
    'Mobile App Development': 'Разработка мобильных приложений',
    'Game Development': 'Разработка игр',
    'Blockchain Development': 'Блокчейн разработка',
    'Project Management': 'Управление проектами',
    'Community Management': 'Управление сообществом',
    'NFT Arts': 'NFT искусство',
    'Illustrations': 'Иллюстрации',
    'Research': 'Исследования',
    'SMM': 'SMM',
    'Copywriting': 'Копирайтинг',
    'Translation': 'Переводы',
    '3D Arts': '3D искусство',
    'Neural Network Operator': 'Оператор нейросетей',
    'AI Agents': 'AI агенты',
    'Website': 'Веб-сайт',
    'Publication': 'Публикации',
    'Product': 'Продукт',
    'Environmental': 'Окружающая среда',
    'Corporate Identity': 'Корпоративная идентичность',
    'Guidelines & Systems': 'Гайдлайны и системы',
    'Conceptual Design': 'Концептуальный дизайн',
    'Video Production': 'Видеопродакшн',
    'Sound Design': 'Звуковой дизайн',
    'Website Development': 'Разработка веб-сайтов',
    'Digital Marketing': 'Цифровой маркетинг',
    'Machine Learning Solutions': 'Решения на основе машинного обучения',
    'Financial Application Development': 'Разработка финансовых приложений',
    
    // Элементы
    'Postcards and flyers': 'Открытки и флаеры',
    'Magazine and newspaper ads': 'Реклама в журналах и газетах',
    'Posters, banners and billboards': 'Плакаты, баннеры и билборды',
    'Infographics': 'Инфографика',
    'Brochures (print and digital)': 'Брошюры (печатные и цифровые)',
    'Vehicle wraps': 'Оклейка транспорта',
    'Signage and trade show displays': 'Вывески и выставочные стенды',
    'Email marketing templates': 'Шаблоны email-маркетинга',
    'PDF presentations': 'PDF-презентации',
    'Menus': 'Меню',
    'Social media ads, banners and graphics': 'Реклама в соцсетях, баннеры и графика',
    'Banner and retargeting ads': 'Баннерная реклама и ретаргетинг',
    'Images for websites and blogs': 'Изображения для сайтов и блогов',
    'Title sequences and end credits': 'Титульные последовательности и титры',
    'Advertisements': 'Рекламные ролики',
    'Animated logos': 'Анимированные логотипы',
    'Trailers': 'Трейлеры',
    'Presentations': 'Презентации',
    'Promotional videos': 'Промо-видео',
    'Tutorial videos': 'Обучающие видео',
    'Websites animation': 'Анимация для сайтов',
    'Apps Promo': 'Промо приложений',
    'Video games teasers': 'Тизеры видеоигр',
    'Motion Banners': 'Анимированные баннеры',
    'GIFs': 'GIF-анимации',
    'T-shirt design': 'Дизайн футболок',
    'Graphic patterns for textiles': 'Графические паттерны для текстиля',
    'Motion graphics': 'Моушн-графика',
    'Stock images': 'Стоковые изображения',
    'Graphic novels': 'Графические романы',
    'Comic books': 'Комиксы',
    'Picture books': 'Книги с картинками',
    'Technical illustration': 'Техническая иллюстрация',
    'Visual identity': 'Визуальная идентичность',
    'Logotype': 'Логотип',
    'Brandbook': 'Брендбук',
    'Logobook': 'Логобук',
    'Style Guide': 'Гайдлайн по стилю',
    'Collors Palletes': 'Цветовые палитры',
    'Typography': 'Типографика',
    'App': 'Приложение',
    'Wireframing': 'Вайрфрейминг',
    'Prototyping': 'Прототипирование',
    'App design': 'Дизайн приложения',
    'Books': 'Книги',
    'Newspapers': 'Газеты',
    'Newsletters': 'Новостные рассылки',
    'Directories': 'Справочники',
    'Annual reports': 'Годовые отчеты',
    'Magazines': 'Журналы',
    'Catalogs': 'Каталоги',
    'Box': 'Коробка',
    'Cann': 'Банка',
    'Bottle': 'Бутылка',
    'Label': 'Этикетка',
    'Package Design': 'Дизайн упаковки',
    'Product Branding': 'Брендинг продукта',
    'Signage': 'Вывески',
    'Wall murals': 'Настенные росписи',
    'Museum exhibitions': 'Музейные экспозиции',
    'Office branding': 'Брендинг офиса',
    'Stadium branding': 'Брендинг стадиона',
    'Event and conference spaces': 'Пространства для мероприятий и конференций',
    'Retail store interiors': 'Интерьеры магазинов',
    'Public transportation navigation': 'Навигация общественного транспорта',
    'Guidebook': 'Руководство',
    'Pitch Deck': 'Питч-дек',
    'Whitepaper': 'Вайтпейпер',
    'Gitbook': 'Gitbook',
    'Presentation': 'Презентация',
    'Brand Kit': 'Бренд-кит',
    'UIX Kit': 'UIX-кит',
    'Brand Concept': 'Концепция бренда',
    'UI Concept': 'UI-концепция',
    'Product Concept': 'Концепция продукта',
    'Merch Concept': 'Концепция мерча',
    'Package Concept': 'Концепция упаковки',
    'App Concept': 'Концепция приложения',
    'Video Marketing': 'Видеомаркетинг',
    'Live Streaming': 'Прямые трансляции',
    'Virtual Reality (VR) and Augmented Reality (AR)': 'Виртуальная реальность (VR) и дополненная реальность (AR)',
    'Audio Production': 'Аудиопродакшн',
    'Audio Post-Production': 'Постпродакшн аудио',
    'Ai Voice Production': 'Производство AI-голоса',
    'Web Application Development': 'Разработка веб-приложений',
    'SEO and Analytics': 'SEO и аналитика',
    'Website Maintenance and Support': 'Поддержка и обслуживание сайта',
    'Search Engine Marketing (SEM)': 'Контекстная реклама (SEM)',
    'Influencer Marketing': 'Маркетинг с инфлюенсерами',
    'Public Relations': 'Связи с общественностью',
    'SMM Design': 'Дизайн для SMM',
    'Content for SMM': 'Контент для SMM',
    'Creation of promotional video': 'Создание промо-видео',
    'Website creation': 'Создание сайта',
    'AI-Powered Chatbots': 'AI-чатботы',
    'Data Analysis and Visualization': 'Анализ и визуализация данных',
    'Business proceses automation and Artificial intelligence': 'Автоматизация бизнес-процессов и искусственный интеллект',
    'Regulatory Compliance and Security': 'Соответствие требованиям и безопасность',
    'Financial UX/UI Design': 'Финансовый UX/UI дизайн',
    'Legal services - Legal Opinion': 'Юридические услуги - Правовое заключение',
    'Tokenomics': 'Токеномика',
    'Whiteparer': 'Вайтпейпер',
    'Pitchdeck': 'Питч-дек',
    'Launch airdrop': 'Запуск эирдропа',
    'Adding to CMC and Gecko': 'Добавление в CMC и Gecko',
    'First listing': 'Первый листинг',
    'Creation and design of git book': 'Создание и дизайн git book',
    'News writing': 'Написание новостей',
    'Translations into other languages': 'Переводы на другие языки',
    'Individual': 'Физическое лицо',
    'Company': 'Компания',
    // Новые переводы для добавленных категорий
    'UI/UX Design': 'UI/UX дизайн',
    'Telegram Bot Development': 'Разработка Telegram ботов',
    'Bot Automation': 'Автоматизация ботов',
    'Bot Integration': 'Интеграция ботов',
    'Bot Maintenance': 'Обслуживание ботов',
    'iOS Development': 'Разработка для iOS',
    'Android Development': 'Разработка для Android',
    'Cross-platform Development': 'Кроссплатформенная разработка',
    'Mobile UI/UX Design': 'Мобильный UI/UX дизайн',
    'App Testing': 'Тестирование приложений',
    'Game Design': 'Дизайн игр',
    'Game Development': 'Разработка игр',
    'Game Art': 'Игровое искусство',
    'Game Animation': 'Игровая анимация',
    'Game Testing': 'Тестирование игр',
    'Smart Contracts': 'Смарт-контракты',
    'DApp Development': 'Разработка DApp',
    'DeFi Solutions': 'DeFi решения',
    'NFT Development': 'NFT разработка',
    'Blockchain Consulting': 'Блокчейн консалтинг',
    'Project Planning': 'Планирование проектов',
    'Agile/Scrum Management': 'Agile/Scrum управление',
    'Team Coordination': 'Координация команды',
    'Risk Management': 'Управление рисками',
    'Community Strategy': 'Стратегия сообщества',
    'Community Moderation': 'Модерация сообщества',
    'Community Engagement': 'Вовлечение сообщества',
    'Community Growth': 'Рост сообщества',
    'NFT Artwork Creation': 'Создание NFT арта',
    'NFT Collection Design': 'Дизайн NFT коллекции',
    'NFT Minting Setup': 'Настройка NFT минта',
    'NFT Marketplace Design': 'Дизайн NFT маркетплейса',
    'Digital Illustration': 'Цифровая иллюстрация',
    'Vector Art': 'Векторная графика',
    'Character Design': 'Дизайн персонажей',
    'Icon Design': 'Дизайн иконок',
    'Market Research': 'Маркетинговые исследования',
    'User Research': 'Исследование пользователей',
    'Competitor Analysis': 'Анализ конкурентов',
    'Data Analysis': 'Анализ данных',
    'SMM Strategy': 'SMM стратегия',
    'Content Creation': 'Создание контента',
    'Social Media Management': 'Управление социальными сетями',
    'Social Media Advertising': 'Реклама в социальных сетях',
    'Web Copywriting': 'Веб-копирайтинг',
    'Advertising Copy': 'Рекламный копирайтинг',
    'SEO Copywriting': 'SEO копирайтинг',
    'Technical Writing': 'Техническое письмо',
    'Document Translation': 'Перевод документов',
    'Website Translation': 'Перевод сайтов',
    'Localization': 'Локализация',
    'Proofreading': 'Корректура',
    '3D Modeling': '3D моделирование',
    '3D Animation': '3D анимация',
    '3D Rendering': '3D рендеринг',
    '3D Visualization': '3D визуализация',
    'Model Training': 'Обучение моделей',
    'Data Processing': 'Обработка данных',
    'Model Optimization': 'Оптимизация моделей',
    'Neural Network Setup': 'Настройка нейросетей',
    'AI Agent Development': 'Разработка AI агентов',
    'Chatbot Development': 'Разработка чатботов',
    'AI Automation': 'AI автоматизация',
    'AI Integration': 'AI интеграция',
    'Usability Testing': 'Тестирование удобства использования'
};

// Функция для получения перевода
function getTranslation(key) {
    return translations[key] || key;
}

const servicesDatabase = {
    // Основные категории (Brief Category)
    categories: [
        { id: 'graphic', name: 'Graphic Design', nameRu: 'Графический дизайн', icon: '🖼️' },
        { id: 'ui-ux', name: 'UI/UX Design', nameRu: 'UI/UX дизайн', icon: '🎨' },
        { id: 'web-dev', name: 'Web Development', nameRu: 'Веб-разработка', icon: '💻' },
        { id: 'tg-bots', name: 'TG bots', nameRu: 'Telegram боты', icon: '🤖' },
        { id: 'mobile-app', name: 'Mobile App Development', nameRu: 'Разработка мобильных приложений', icon: '📱' },
        { id: 'game-dev', name: 'Game Development', nameRu: 'Разработка игр', icon: '🎮' },
        { id: 'blockchain', name: 'Blockchain Development', nameRu: 'Блокчейн разработка', icon: '⛓️' },
        { id: 'project-mgmt', name: 'Project Management', nameRu: 'Управление проектами', icon: '📊' },
        { id: 'community', name: 'Community Management', nameRu: 'Управление сообществом', icon: '👥' },
        { id: 'nft-arts', name: 'NFT Arts', nameRu: 'NFT искусство', icon: '💎' },
        { id: 'illustrations', name: 'Illustrations', nameRu: 'Иллюстрации', icon: '✏️' },
        { id: 'research', name: 'Research', nameRu: 'Исследования', icon: '🔬' },
        { id: 'smm', name: 'SMM', nameRu: 'SMM', icon: '📱' },
        { id: 'copywriting', name: 'Copywriting', nameRu: 'Копирайтинг', icon: '✍️' },
        { id: 'translation', name: 'Translation', nameRu: 'Переводы', icon: '🌐' },
        { id: '3d-arts', name: '3D Arts', nameRu: '3D искусство', icon: '🎭' },
        { id: 'video', name: 'Video Production', nameRu: 'Видеопродакшн', icon: '🎥' },
        { id: 'sound', name: 'Sound Production', nameRu: 'Звуковой продакшн', icon: '🔊' },
        { id: 'neural-network', name: 'Neural Network Operator', nameRu: 'Оператор нейросетей', icon: '🧠' },
        { id: 'ai-agents', name: 'AI Agents', nameRu: 'AI агенты', icon: '🤖' },
        // Дополнительные категории
        { id: 'marketing', name: 'Marketing & advertising', nameRu: 'Маркетинг и реклама', icon: '📢' },
        { id: 'motion', name: 'Motion Design', nameRu: 'Моушн-дизайн', icon: '🎬' },
        { id: 'art', name: 'Art and illustration', nameRu: 'Искусство и иллюстрация', icon: '🎨' },
        { id: 'website', name: 'Website', nameRu: 'Веб-сайт', icon: '🌐' },
        { id: 'publication', name: 'Publication', nameRu: 'Публикации', icon: '📄' },
        { id: 'product', name: 'Product', nameRu: 'Продукт', icon: '📦' },
        { id: 'environmental', name: 'Environmental', nameRu: 'Окружающая среда', icon: '🏢' },
        { id: 'corporate', name: 'Corporate Identity', nameRu: 'Корпоративная идентичность', icon: '🏛️' },
        { id: 'guidelines', name: 'Guidelines & Systems', nameRu: 'Гайдлайны и системы', icon: '📋' },
        { id: 'concept', name: 'Conceptual Design', nameRu: 'Концептуальный дизайн', icon: '💡' },
        { id: 'digital', name: 'Digital Marketing', nameRu: 'Цифровой маркетинг', icon: '📱' },
        { id: 'ai', name: 'Machine Learning Solutions', nameRu: 'Решения на основе машинного обучения', icon: '🤖' },
        { id: 'fintech', name: 'Financial Application Development', nameRu: 'Разработка финансовых приложений', icon: '💰' }
    ],

    // Подкатегории по типам услуг
    subcategories: {
        marketing: [
            { id: 'marketing-ads', name: 'Marketing & advertising', items: ['Marketing & advertising'] },
            { id: 'postcards', name: 'Postcards and flyers', items: ['Postcards and flyers'] },
            { id: 'magazine-ads', name: 'Magazine and newspaper ads', items: ['Magazine and newspaper ads'] },
            { id: 'posters', name: 'Posters, banners and billboards', items: ['Posters, banners and billboards'] },
            { id: 'infographics', name: 'Infographics', items: ['Infographics'] },
            { id: 'brochures', name: 'Brochures (print and digital)', items: ['Brochures (print and digital)'] },
            { id: 'vehicle-wraps', name: 'Vehicle wraps', items: ['Vehicle wraps'] },
            { id: 'signage', name: 'Signage and trade show displays', items: ['Signage and trade show displays'] },
            { id: 'email-templates', name: 'Email marketing templates', items: ['Email marketing templates'] },
            { id: 'pdf-presentations', name: 'PDF presentations', items: ['PDF presentations'] },
            { id: 'menus', name: 'Menus', items: ['Menus'] },
            { id: 'social-ads', name: 'Social media ads, banners and graphics', items: ['Social media ads, banners and graphics'] },
            { id: 'banner-ads', name: 'Banner and retargeting ads', items: ['Banner and retargeting ads'] },
            { id: 'website-images', name: 'Images for websites and blogs', items: ['Images for websites and blogs'] }
        ],
        motion: [
            { id: 'motion-design', name: 'Motion Design', items: ['Motion Design'] },
            { id: 'title-sequences', name: 'Title sequences and end credits', items: ['Title sequences and end credits'] },
            { id: 'advertisements', name: 'Advertisements', items: ['Advertisements'] },
            { id: 'animated-logos', name: 'Animated logos', items: ['Animated logos'] },
            { id: 'trailers', name: 'Trailers', items: ['Trailers'] },
            { id: 'presentations', name: 'Presentations', items: ['Presentations'] },
            { id: 'promo-videos', name: 'Promotional videos', items: ['Promotional videos'] },
            { id: 'tutorial-videos', name: 'Tutorial videos', items: ['Tutorial videos'] },
            { id: 'websites-animation', name: 'Websites animation', items: ['Websites animation'] },
            { id: 'apps-promo', name: 'Apps Promo', items: ['Apps Promo'] },
            { id: 'video-games-teasers', name: 'Video games teasers', items: ['Video games teasers'] },
            { id: 'motion-banners', name: 'Motion Banners', items: ['Motion Banners'] },
            { id: 'gifs', name: 'GIFs', items: ['GIFs'] }
        ],
        art: [
            { id: 'art-illustration', name: 'Art and illustration', items: ['Art and illustration'] },
            { id: 't-shirt-design', name: 'T-shirt design', items: ['T-shirt design'] },
            { id: 'textile-patterns', name: 'Graphic patterns for textiles', items: ['Graphic patterns for textiles'] },
            { id: 'motion-graphics', name: 'Motion graphics', items: ['Motion graphics'] },
            { id: 'stock-images', name: 'Stock images', items: ['Stock images'] },
            { id: 'graphic-novels', name: 'Graphic novels', items: ['Graphic novels'] },
            { id: 'comic-books', name: 'Comic books', items: ['Comic books'] },
            { id: 'picture-books', name: 'Picture books', items: ['Picture books'] },
            { id: 'infographics-art', name: 'Infographics', items: ['Infographics'] },
            { id: 'technical-illustration', name: 'Technical illustration', items: ['Technical illustration'] }
        ],
        graphic: [
            { id: 'graphic-design', name: 'Graphic Design', items: ['Graphic Design'] },
            { id: 'visual-identity', name: 'Visual identity', items: ['Visual identity'] },
            { id: 'logotype', name: 'Logotype', items: ['Logotype'] },
            { id: 'brandbook', name: 'Brandbook', items: ['Brandbook'] },
            { id: 'logobook', name: 'Logobook', items: ['Logobook'] },
            { id: 'style-guide', name: 'Style Guide', items: ['Style Guide'] },
            { id: 'colors-palettes', name: 'Collors Palletes', items: ['Collors Palletes'] },
            { id: 'typography', name: 'Typography', items: ['Typography'] }
        ],
        'ui-ux': [
            { id: 'ui-ux-design', name: 'UI/UX Design', items: ['UI/UX Design'] },
            { id: 'website', name: 'Website', items: ['Website'] },
            { id: 'app', name: 'App', items: ['App'] },
            { id: 'wireframing', name: 'Wireframing', items: ['Wireframing'] },
            { id: 'prototyping', name: 'Prototyping', items: ['Prototyping'] },
            { id: 'app-design', name: 'App design', items: ['App design'] },
            { id: 'user-research', name: 'User Research', items: ['User Research'] },
            { id: 'usability-testing', name: 'Usability Testing', items: ['Usability Testing'] }
        ],
        'tg-bots': [
            { id: 'telegram-bot', name: 'Telegram Bot Development', items: ['Telegram Bot Development'] },
            { id: 'bot-automation', name: 'Bot Automation', items: ['Bot Automation'] },
            { id: 'bot-integration', name: 'Bot Integration', items: ['Bot Integration'] },
            { id: 'bot-maintenance', name: 'Bot Maintenance', items: ['Bot Maintenance'] }
        ],
        'mobile-app': [
            { id: 'ios-dev', name: 'iOS Development', items: ['iOS Development'] },
            { id: 'android-dev', name: 'Android Development', items: ['Android Development'] },
            { id: 'cross-platform', name: 'Cross-platform Development', items: ['Cross-platform Development'] },
            { id: 'mobile-ui', name: 'Mobile UI/UX Design', items: ['Mobile UI/UX Design'] },
            { id: 'app-testing', name: 'App Testing', items: ['App Testing'] }
        ],
        'game-dev': [
            { id: 'game-design', name: 'Game Design', items: ['Game Design'] },
            { id: 'game-development', name: 'Game Development', items: ['Game Development'] },
            { id: 'game-art', name: 'Game Art', items: ['Game Art'] },
            { id: 'game-animation', name: 'Game Animation', items: ['Game Animation'] },
            { id: 'game-testing', name: 'Game Testing', items: ['Game Testing'] }
        ],
        'blockchain': [
            { id: 'smart-contracts', name: 'Smart Contracts', items: ['Smart Contracts'] },
            { id: 'dapp-dev', name: 'DApp Development', items: ['DApp Development'] },
            { id: 'defi', name: 'DeFi Solutions', items: ['DeFi Solutions'] },
            { id: 'nft-dev', name: 'NFT Development', items: ['NFT Development'] },
            { id: 'blockchain-consulting', name: 'Blockchain Consulting', items: ['Blockchain Consulting'] }
        ],
        'project-mgmt': [
            { id: 'project-planning', name: 'Project Planning', items: ['Project Planning'] },
            { id: 'agile-scrum', name: 'Agile/Scrum Management', items: ['Agile/Scrum Management'] },
            { id: 'team-coordination', name: 'Team Coordination', items: ['Team Coordination'] },
            { id: 'risk-management', name: 'Risk Management', items: ['Risk Management'] }
        ],
        'community': [
            { id: 'community-strategy', name: 'Community Strategy', items: ['Community Strategy'] },
            { id: 'moderation', name: 'Community Moderation', items: ['Community Moderation'] },
            { id: 'engagement', name: 'Community Engagement', items: ['Community Engagement'] },
            { id: 'growth', name: 'Community Growth', items: ['Community Growth'] }
        ],
        'nft-arts': [
            { id: 'nft-artwork', name: 'NFT Artwork Creation', items: ['NFT Artwork Creation'] },
            { id: 'nft-collection', name: 'NFT Collection Design', items: ['NFT Collection Design'] },
            { id: 'nft-minting', name: 'NFT Minting Setup', items: ['NFT Minting Setup'] },
            { id: 'nft-marketplace', name: 'NFT Marketplace Design', items: ['NFT Marketplace Design'] }
        ],
        'illustrations': [
            { id: 'digital-illustration', name: 'Digital Illustration', items: ['Digital Illustration'] },
            { id: 'vector-art', name: 'Vector Art', items: ['Vector Art'] },
            { id: 'character-design', name: 'Character Design', items: ['Character Design'] },
            { id: 'icon-design', name: 'Icon Design', items: ['Icon Design'] }
        ],
        'research': [
            { id: 'market-research', name: 'Market Research', items: ['Market Research'] },
            { id: 'user-research', name: 'User Research', items: ['User Research'] },
            { id: 'competitor-analysis', name: 'Competitor Analysis', items: ['Competitor Analysis'] },
            { id: 'data-analysis', name: 'Data Analysis', items: ['Data Analysis'] }
        ],
        'smm': [
            { id: 'smm-strategy', name: 'SMM Strategy', items: ['SMM Strategy'] },
            { id: 'content-creation', name: 'Content Creation', items: ['Content Creation'] },
            { id: 'social-media-management', name: 'Social Media Management', items: ['Social Media Management'] },
            { id: 'advertising', name: 'Social Media Advertising', items: ['Social Media Advertising'] }
        ],
        'copywriting': [
            { id: 'web-copy', name: 'Web Copywriting', items: ['Web Copywriting'] },
            { id: 'ad-copy', name: 'Advertising Copy', items: ['Advertising Copy'] },
            { id: 'seo-copy', name: 'SEO Copywriting', items: ['SEO Copywriting'] },
            { id: 'technical-writing', name: 'Technical Writing', items: ['Technical Writing'] }
        ],
        'translation': [
            { id: 'document-translation', name: 'Document Translation', items: ['Document Translation'] },
            { id: 'website-translation', name: 'Website Translation', items: ['Website Translation'] },
            { id: 'localization', name: 'Localization', items: ['Localization'] },
            { id: 'proofreading', name: 'Proofreading', items: ['Proofreading'] }
        ],
        '3d-arts': [
            { id: '3d-modeling', name: '3D Modeling', items: ['3D Modeling'] },
            { id: '3d-animation', name: '3D Animation', items: ['3D Animation'] },
            { id: '3d-rendering', name: '3D Rendering', items: ['3D Rendering'] },
            { id: '3d-visualization', name: '3D Visualization', items: ['3D Visualization'] }
        ],
        'neural-network': [
            { id: 'model-training', name: 'Model Training', items: ['Model Training'] },
            { id: 'data-processing', name: 'Data Processing', items: ['Data Processing'] },
            { id: 'model-optimization', name: 'Model Optimization', items: ['Model Optimization'] },
            { id: 'neural-network-setup', name: 'Neural Network Setup', items: ['Neural Network Setup'] }
        ],
        'ai-agents': [
            { id: 'ai-agent-development', name: 'AI Agent Development', items: ['AI Agent Development'] },
            { id: 'chatbot-development', name: 'Chatbot Development', items: ['Chatbot Development'] },
            { id: 'ai-automation', name: 'AI Automation', items: ['AI Automation'] },
            { id: 'ai-integration', name: 'AI Integration', items: ['AI Integration'] }
        ],
        publication: [
            { id: 'publication', name: 'Publication', items: ['Publication'] },
            { id: 'books', name: 'Books', items: ['Books'] },
            { id: 'newspapers', name: 'Newspapers', items: ['Newspapers'] },
            { id: 'newsletters', name: 'Newsletters', items: ['Newsletters'] },
            { id: 'directories', name: 'Directories', items: ['Directories'] },
            { id: 'annual-reports', name: 'Annual reports', items: ['Annual reports'] },
            { id: 'magazines', name: 'Magazines', items: ['Magazines'] },
            { id: 'catalogs', name: 'Catalogs', items: ['Catalogs'] }
        ],
        product: [
            { id: 'product', name: 'Product', items: ['Product'] },
            { id: 'box', name: 'Box', items: ['Box'] },
            { id: 'cann', name: 'Cann', items: ['Cann'] },
            { id: 'bottle', name: 'Bottle', items: ['Bottle'] },
            { id: 'label', name: 'Label', items: ['Label'] },
            { id: 'package-design', name: 'Package Design', items: ['Package Design'] },
            { id: 'product-branding', name: 'Product Branding', items: ['Product Branding'] }
        ],
        environmental: [
            { id: 'environmental', name: 'Environmental', items: ['Environmental'] },
            { id: 'signage', name: 'Signage', items: ['Signage'] },
            { id: 'wall-murals', name: 'Wall murals', items: ['Wall murals'] },
            { id: 'museum-exhibitions', name: 'Museum exhibitions', items: ['Museum exhibitions'] },
            { id: 'office-branding', name: 'Office branding', items: ['Office branding'] },
            { id: 'stadium-branding', name: 'Stadium branding', items: ['Stadium branding'] },
            { id: 'event-spaces', name: 'Event and conference spaces', items: ['Event and conference spaces'] },
            { id: 'retail-interiors', name: 'Retail store interiors', items: ['Retail store interiors'] },
            { id: 'public-transport', name: 'Public transportation navigation', items: ['Public transportation navigation'] }
        ],
        corporate: [
            { id: 'corporate-identity', name: 'Corporate Identity', items: ['Corporate Identity'] },
            { id: 'brandbook-corp', name: 'Brandbook', items: ['Brandbook'] },
            { id: 'guidebook', name: 'Guidebook', items: ['Guidebook'] },
            { id: 'logotype-corp', name: 'Logotype', items: ['Logotype'] },
            { id: 'style-guide-corp', name: 'Style Guide', items: ['Style Guide'] }
        ],
        guidelines: [
            { id: 'guidelines', name: 'Guidelines & Systems', items: ['Guidelines & Systems'] },
            { id: 'pitch-deck', name: 'Pitch Deck', items: ['Pitch Deck'] },
            { id: 'whitepaper', name: 'Whitepaper', items: ['Whitepaper'] },
            { id: 'gitbook', name: 'Gitbook', items: ['Gitbook'] },
            { id: 'presentation', name: 'Presentation', items: ['Presentation'] },
            { id: 'brand-kit', name: 'Brand Kit', items: ['Brand Kit'] },
            { id: 'uix-kit', name: 'UIX Kit', items: ['UIX Kit'] }
        ],
        concept: [
            { id: 'concept-design', name: 'Conceptual Design', items: ['Conceptual Design'] },
            { id: 'brand-concept', name: 'Brand Concept', items: ['Brand Concept'] },
            { id: 'ui-concept', name: 'UI Concept', items: ['UI Concept'] },
            { id: 'product-concept', name: 'Product Concept', items: ['Product Concept'] },
            { id: 'merch-concept', name: 'Merch Concept', items: ['Merch Concept'] },
            { id: 'package-concept', name: 'Package Concept', items: ['Package Concept'] },
            { id: 'app-concept', name: 'App Concept', items: ['App Concept'] }
        ],
        video: [
            { id: 'video-production', name: 'Video Production', items: ['Video Production'] },
            { id: 'video-marketing', name: 'Video Marketing', items: ['Video Marketing'] },
            { id: 'live-streaming', name: 'Live Streaming', items: ['Live Streaming'] },
            { id: 'vr-ar', name: 'Virtual Reality (VR) and Augmented Reality (AR)', items: ['Virtual Reality (VR) and Augmented Reality (AR)'] }
        ],
        sound: [
            { id: 'sound-design', name: 'Sound Design', items: ['Sound Design'] },
            { id: 'audio-production', name: 'Audio Production', items: ['Audio Production'] },
            { id: 'audio-post', name: 'Audio Post-Production', items: ['Audio Post-Production'] },
            { id: 'ai-voice', name: 'Ai Voice Production', items: ['Ai Voice Production'] }
        ],
        'web-dev': [
            { id: 'website-dev', name: 'Website Development', items: ['Website Development'] },
            { id: 'web-app', name: 'Web Application Development', items: ['Web Application Development'] },
            { id: 'seo-analytics', name: 'SEO and Analytics', items: ['SEO and Analytics'] },
            { id: 'website-maintenance', name: 'Website Maintenance and Support', items: ['Website Maintenance and Support'] }
        ],
        digital: [
            { id: 'digital-marketing', name: 'Digital Marketing', items: ['Digital Marketing'] },
            { id: 'sem', name: 'Search Engine Marketing (SEM)', items: ['Search Engine Marketing (SEM)'] },
            { id: 'influencer', name: 'Influencer Marketing', items: ['Influencer Marketing'] },
            { id: 'pr', name: 'Public Relations', items: ['Public Relations'] },
            { id: 'smm-design', name: 'SMM Design', items: ['SMM Design'] },
            { id: 'content-smm', name: 'Content for SMM', items: ['Content for SMM'] },
            { id: 'promo-video', name: 'Creation of promotional video', items: ['Creation of promotional video'] },
            { id: 'website-creation', name: 'Website creation', items: ['Website creation'] }
        ],
        ai: [
            { id: 'ml-solutions', name: 'Machine Learning Solutions', items: ['Machine Learning Solutions'] },
            { id: 'chatbots', name: 'AI-Powered Chatbots', items: ['AI-Powered Chatbots'] },
            { id: 'data-visualization', name: 'Data Analysis and Visualization', items: ['Data Analysis and Visualization'] },
            { id: 'automation', name: 'Business proceses automation and Artificial intelligence', items: ['Business proceses automation and Artificial intelligence'] }
        ],
        fintech: [
            { id: 'fintech-dev', name: 'Financial Application Development', items: ['Financial Application Development'] },
            { id: 'compliance', name: 'Regulatory Compliance and Security', items: ['Regulatory Compliance and Security'] },
            { id: 'financial-ux', name: 'Financial UX/UI Design', items: ['Financial UX/UI Design'] },
            { id: 'legal-opinion', name: 'Legal services - Legal Opinion', items: ['Legal services - Legal Opinion'] },
            { id: 'tokenomics', name: 'Tokenomics', items: ['Tokenomics'] },
            { id: 'whitepaper-fin', name: 'Whiteparer', items: ['Whiteparer'] },
            { id: 'pitchdeck-fin', name: 'Pitchdeck', items: ['Pitchdeck'] },
            { id: 'airdrop', name: 'Launch airdrop', items: ['Launch airdrop'] },
            { id: 'cmc-gecko', name: 'Adding to CMC and Gecko', items: ['Adding to CMC and Gecko'] },
            { id: 'first-listing', name: 'First listing', items: ['First listing'] },
            { id: 'gitbook-fin', name: 'Creation and design of git book', items: ['Creation and design of git book'] },
            { id: 'news-writing', name: 'News writing', items: ['News writing'] },
            { id: 'translations', name: 'Translations into other languages', items: ['Translations into other languages'] }
        ]
    },

    // Брендинговые услуги
    brandServices: [
        { id: 'brand-audit', name: 'Brand Audit and Analysis', category: 'marketing' },
        { id: 'rebranding', name: 'Rebranding Strategy and Implementation', category: 'motion' },
        { id: 'brand-refresh', name: 'Brand Refresh and Content Revitalization', category: 'art' },
        { id: 'omnichannel', name: 'Omnichannel Brand Experience', category: 'graphic' }
    ],

    // Типы клиентов
    clientTypes: [
        { id: 'individual', name: 'Individual', nameRu: 'Физическое лицо', icon: '👤' },
        { id: 'company', name: 'Company', nameRu: 'Компания', icon: '🏢' }
    ],

    // Outstaff позиции
    outstaffPositions: [
        { id: 'graphic-designer', name: 'Graphic Designer', category: 'marketing' },
        { id: 'motion-designer', name: 'Motion Designer', category: 'motion' },
        { id: 'frontend-web', name: 'Frontend Web Dev', category: 'art' },
        { id: 'ios-frontend', name: 'iOS Frontend Developer', category: 'graphic' },
        { id: 'android-frontend', name: 'Android Frontend Dev', category: 'website' },
        { id: 'backend-web', name: 'Backend Web Dev', category: 'publication' },
        { id: 'backend-mobile', name: 'Backend Dev iOS | Android', category: 'product' },
        { id: 'smm-manager', name: 'SMM Manager', category: 'environmental' },
        { id: 'article-creator', name: 'Article Creator', category: 'corporate' }
    ],

    // Все доступные сервисы (из колонки Services)
    allServices: [
        'Art and illustration',
        'Conceptual Design',
        'Corporate Identity',
        'Digital Marketing',
        'Environmental',
        'Financial Application Development',
        'Graphic Design',
        'Guidelines & Systems',
        'Machine Learning Solutions',
        'Marketing & advertising',
        'Motion Design',
        'Product',
        'Publication',
        'Sound Design',
        'Video Production',
        'Website',
        'Website Development'
    ],

    // Ценообразование (базовые цены в условных единицах)
    pricing: {
        base: {
            'graphic': 70000,
            'ui-ux': 120000,
            'web-dev': 200000,
            'tg-bots': 150000,
            'mobile-app': 250000,
            'game-dev': 300000,
            'blockchain': 350000,
            'project-mgmt': 100000,
            'community': 80000,
            'nft-arts': 100000,
            'illustrations': 60000,
            'research': 90000,
            'smm': 70000,
            'copywriting': 50000,
            'translation': 40000,
            '3d-arts': 150000,
            'video': 150000,
            'sound': 80000,
            'neural-network': 200000,
            'ai-agents': 180000,
            // Дополнительные категории
            'marketing': 50000,
            'motion': 80000,
            'art': 60000,
            'website': 100000,
            'publication': 40000,
            'product': 90000,
            'environmental': 120000,
            'corporate': 150000,
            'guidelines': 80000,
            'concept': 100000,
            'digital': 60000,
            'ai': 250000,
            'fintech': 300000
        },
        multiplier: {
            'individual': 0.8,
            'company': 1.2
        },
        itemMultiplier: 0.3 // За каждый дополнительный элемент
    }
};

// Функция для получения подкатегорий по категории
function getSubcategoriesByCategory(categoryId) {
    return servicesDatabase.subcategories[categoryId] || [];
}

// Функция для расчета стоимости
function calculatePrice(selectedCategories, selectedItems, clientType) {
    let totalPrice = 0;
    const baseMultiplier = servicesDatabase.pricing.multiplier[clientType] || 1;
    
    selectedCategories.forEach(categoryId => {
        const basePrice = servicesDatabase.pricing.base[categoryId] || 0;
        totalPrice += basePrice * baseMultiplier;
    });
    
    // Добавляем стоимость за каждый выбранный элемент
    const itemCount = Object.values(selectedItems).flat().length;
    const itemPrice = servicesDatabase.pricing.base.marketing * servicesDatabase.pricing.itemMultiplier;
    totalPrice += itemCount * itemPrice * baseMultiplier;
    
    return Math.round(totalPrice);
}

// Функция для генерации краткого брифа
function generateBrief(selectedCategories, selectedItems, clientType, userInfo) {
    const categories = selectedCategories.map(id => {
        const cat = servicesDatabase.categories.find(c => c.id === id);
        return cat ? cat.nameRu : id;
    });
    
    const items = Object.entries(selectedItems).map(([categoryId, items]) => {
        const cat = servicesDatabase.categories.find(c => c.id === categoryId);
        return {
            category: cat ? cat.nameRu : categoryId,
            items: items.map(item => getTranslation(item))
        };
    });
    
    const clientTypeName = servicesDatabase.clientTypes.find(ct => ct.id === clientType)?.nameRu || clientType;
    
    return {
        client: userInfo,
        clientType: clientTypeName,
        categories: categories,
        selectedItems: items,
        estimatedPrice: calculatePrice(selectedCategories, selectedItems, clientType),
        timestamp: new Date().toISOString()
    };
}
