// Brandbook Calculator Service Data

export interface Service {
  id: string;
  category: string;
  name: string;
  description: string;
  icon: string;
  price: number;
  includes?: string[];
  example?: boolean;
  link?: string;
  image?: string;
}

export interface Category {
  id: string;
  name: string;
}

export const categories: Category[] = [
  { id: 'core', name: 'Основные услуги' },
  { id: 'identity', name: 'Айдентика' },
  { id: 'additional', name: 'Дополнительно' },
  { id: 'digital', name: 'Цифровые решения' },
  { id: 'casino', name: 'Казино UIX' },
  { id: 'examples', name: 'Кейсы' }
];

export const services: Service[] = [
  // Основные услуги
  {
    id: 'brandbook',
    category: 'core',
    name: 'Брендбук',
    description: 'Полный брендбук с руководством по использованию',
    icon: '📚',
    price: 5000,
    includes: [
      'Логотип и его вариации',
      'Цветовая палитра',
      'Типографика',
      'Иконография',
      'Фотографии и иллюстрации',
      'Примеры применения',
      'Руководство по использованию (50+ страниц)'
    ]
  },
  {
    id: 'identity',
    category: 'identity',
    name: 'Айдентика',
    description: 'Комплексная разработка визуальной идентичности',
    icon: '🎨',
    price: 2500,
    includes: [
      'Разработка логотипа',
      'Фирменный стиль',
      'Цветовая палитра',
      'Типографика',
      'Базовые элементы'
    ]
  },
  {
    id: 'logobook',
    category: 'identity',
    name: 'Логобук',
    description: 'Детальное руководство по использованию логотипа',
    icon: '📖',
    price: 1500,
    includes: [
      'Все варианты логотипа',
      'Правила размещения',
      'Минимальные размеры',
      'Запрещенные варианты',
      'Цветовые схемы',
      'Примеры применения'
    ]
  },
  {
    id: 'logo-variations',
    category: 'identity',
    name: 'Вариации логотипа',
    description: 'Дополнительные варианты логотипа',
    icon: '🔄',
    price: 800,
    includes: [
      'Горизонтальный вариант',
      'Вертикальный вариант',
      'Иконка',
      'Монохромные версии',
      'Адаптивные варианты'
    ]
  },
  {
    id: 'color-palette',
    category: 'identity',
    name: 'Расширенная цветовая палитра',
    description: 'Дополнительные цветовые решения',
    icon: '🌈',
    price: 400,
    includes: [
      'Дополнительные цвета',
      'Градиенты',
      'Цветовые комбинации',
      'Примеры использования'
    ]
  },
  {
    id: 'typography',
    category: 'identity',
    name: 'Типографическая система',
    description: 'Полная система типографики',
    icon: '✍️',
    price: 600,
    includes: [
      'Основные шрифты',
      'Дополнительные шрифты',
      'Иерархия заголовков',
      'Примеры текстов',
      'Руководство по использованию'
    ]
  },
  {
    id: 'iconography',
    category: 'identity',
    name: 'Иконографическая система',
    description: 'Набор фирменных иконок',
    icon: '🔷',
    price: 1500,
    includes: [
      'Набор из 30+ иконок',
      'Стиль иконок',
      'Вариации (заливка/контур)',
      'Размеры и сетка',
      'Файлы SVG и PNG'
    ]
  },
  {
    id: 'patterns',
    category: 'identity',
    name: 'Паттерны и текстуры',
    description: 'Фирменные паттерны и текстуры',
    icon: '🔲',
    price: 800,
    includes: [
      'Базовые паттерны',
      'Текстуры',
      'Геометрические элементы',
      'Примеры применения'
    ]
  },
  {
    id: 'photography',
    category: 'identity',
    name: 'Руководство по фотографии',
    description: 'Стиль и правила съемки',
    icon: '📷',
    price: 700,
    includes: [
      'Стиль фотографии',
      'Примеры хороших фото',
      'Примеры плохих фото',
      'Рекомендации по съемке',
      'Обработка изображений'
    ]
  },
  {
    id: 'illustration',
    category: 'identity',
    name: 'Иллюстративный стиль',
    description: 'Стиль иллюстраций для бренда',
    icon: '🎭',
    price: 1000,
    includes: [
      'Стиль иллюстраций',
      'Примеры иллюстраций',
      'Цветовая схема',
      'Техника исполнения',
      'Примеры применения'
    ]
  },
  // Дополнительные услуги
  {
    id: 'business-cards',
    category: 'additional',
    name: 'Визитные карточки',
    description: 'Дизайн визитных карточек',
    icon: '💼',
    price: 400,
    includes: [
      'Дизайн лицевой стороны',
      'Дизайн обратной стороны',
      'Варианты материалов',
      'Макеты для печати'
    ]
  },
  {
    id: 'letterhead',
    category: 'additional',
    name: 'Бланки и конверты',
    description: 'Фирменные бланки и конверты',
    icon: '✉️',
    price: 600,
    includes: [
      'Дизайн бланка',
      'Дизайн конверта',
      'Макеты для печати',
      'Цифровые шаблоны'
    ]
  },
  {
    id: 'presentation',
    category: 'additional',
    name: 'Шаблоны презентаций',
    description: 'Фирменные шаблоны для презентаций',
    icon: '📊',
    price: 800,
    includes: [
      'Шаблоны PowerPoint/Keynote',
      'Титульные слайды',
      'Слайды контента',
      'Иконки и элементы',
      'Примеры использования'
    ]
  },
  {
    id: 'email-templates',
    category: 'additional',
    name: 'Шаблоны email',
    description: 'Фирменные шаблоны для email-рассылок',
    icon: '📧',
    price: 600,
    includes: [
      'Шаблоны для рассылок',
      'Шаблоны для транзакций',
      'Адаптивная верстка',
      'HTML и PSD файлы'
    ]
  },
  {
    id: 'social-media',
    category: 'additional',
    name: 'SMM пакет',
    description: 'Шаблоны для социальных сетей',
    icon: '📱',
    price: 1600,
    includes: [
      'Шаблоны постов',
      'Обложки для соцсетей',
      'Stories шаблоны',
      'Адаптация под платформы',
      'Примеры использования'
    ]
  },
  {
    id: 'merchandise',
    category: 'additional',
    name: 'Мерчендайз',
    description: 'Дизайн фирменной продукции',
    icon: '👕',
    price: 1800,
    includes: [
      'Дизайн футболок',
      'Дизайн сумок',
      'Дизайн канцелярии',
      'Примеры применения',
      'Рекомендации по производству'
    ]
  },
  {
    id: 'packaging',
    category: 'additional',
    name: 'Упаковка',
    description: 'Дизайн упаковки продукции',
    icon: '📦',
    price: 1200,
    includes: [
      'Дизайн основной упаковки',
      'Варианты упаковки',
      'Макеты для печати',
      '3D визуализация',
      'Рекомендации по материалам'
    ]
  },
  {
    id: 'outdoor',
    category: 'additional',
    name: 'Наружная реклама',
    description: 'Дизайн для наружной рекламы',
    icon: '🪧',
    price: 900,
    includes: [
      'Билборды',
      'Вывески',
      'Баннеры',
      'Макеты для печати',
      'Рекомендации по размещению'
    ]
  },
  // Цифровые решения
  {
    id: 'vector-storage',
    category: 'digital',
    name: 'Векторное хранилище',
    description: 'Облачное хранилище всех векторных файлов',
    icon: '☁️',
    price: 500,
    includes: [
      'Хранение всех векторных файлов',
      'Организация по категориям',
      'Поиск и фильтрация',
      'Доступ 24/7',
      'Резервное копирование'
    ]
  },
  {
    id: 'personal-cabinet',
    category: 'digital',
    name: 'Личный кабинет',
    description: 'Персональный доступ ко всем ресурсам',
    icon: '👤',
    price: 800,
    includes: [
      'Личный кабинет клиента',
      'Доступ ко всем файлам',
      'История версий',
      'Загрузка/скачивание',
      'Комментарии и правки',
      'Уведомления об обновлениях'
    ]
  },
  {
    id: 'file-storage',
    category: 'digital',
    name: 'Хранение файлов (1 год)',
    description: 'Годовое хранение всех исходников',
    icon: '💾',
    price: 300,
    includes: [
      'Хранение всех исходников',
      'AI, EPS, PDF файлы',
      'PSD, Sketch, Figma файлы',
      'Фотографии и изображения',
      'Резервное копирование',
      'Техническая поддержка'
    ]
  },
  {
    id: 'file-storage-2',
    category: 'digital',
    name: 'Хранение файлов (2 года)',
    description: 'Двухлетнее хранение всех исходников',
    icon: '💾',
    price: 500,
    includes: [
      'Хранение всех исходников',
      'AI, EPS, PDF файлы',
      'PSD, Sketch, Figma файлы',
      'Фотографии и изображения',
      'Резервное копирование',
      'Техническая поддержка',
      'Приоритетная поддержка'
    ]
  },
  {
    id: 'file-storage-3',
    category: 'digital',
    name: 'Хранение файлов (3 года)',
    description: 'Трехлетнее хранение всех исходников',
    icon: '💾',
    price: 700,
    includes: [
      'Хранение всех исходников',
      'AI, EPS, PDF файлы',
      'PSD, Sketch, Figma файлы',
      'Фотографии и изображения',
      'Резервное копирование',
      'Техническая поддержка',
      'Приоритетная поддержка',
      'Бесплатные обновления'
    ]
  },
  {
    id: 'source-files',
    category: 'digital',
    name: 'Исходные файлы',
    description: 'Все исходные файлы в различных форматах',
    icon: '📁',
    price: 500,
    includes: [
      'AI (Adobe Illustrator)',
      'EPS файлы',
      'PDF файлы',
      'PSD (Photoshop)',
      'Figma файлы',
      'SVG файлы',
      'PNG в различных размерах'
    ]
  },
  {
    id: 'brand-portal',
    category: 'digital',
    name: 'Бренд-портал',
    description: 'Онлайн-платформа с доступом к брендбуку',
    icon: '🌐',
    price: 2500,
    includes: [
      'Онлайн-версия брендбука',
      'Интерактивные примеры',
      'Генератор логотипов',
      'Скачивание файлов',
      'Обновления в реальном времени',
      'Мобильная версия',
      'Многоязычность'
    ]
  },
  {
    id: 'api-access',
    category: 'digital',
    name: 'API доступ',
    description: 'API для интеграции бренд-ресурсов',
    icon: '🔌',
    price: 1000,
    includes: [
      'REST API',
      'Документация',
      'Примеры интеграции',
      'Техническая поддержка',
      'Обновления API'
    ]
  },
  // Казино UIX блоки
  {
    id: 'casino-research',
    category: 'casino',
    name: 'Исследование и стратегия',
    description: 'Анализ конкурентов, исследование пользователей, персоны',
    icon: '🔬',
    price: 3500,
    includes: [
      'Анализ конкурентов (Stake.com, Beton.win)',
      'User Research (интервью, опросы)',
      'Определение целевой аудитории',
      'Создание персон пользователей',
      'User Journey Map'
    ]
  },
  {
    id: 'casino-architecture',
    category: 'casino',
    name: 'Информационная архитектура',
    description: 'Sitemap, навигация, User Flow Map, wireframes',
    icon: '🗺️',
    price: 3500,
    includes: [
      'Структура сайта (Sitemap)',
      'Навигационная структура',
      'Карта пользовательских потоков',
      'Wireframing основных страниц',
      'Прототипирование навигации'
    ]
  },
  {
    id: 'casino-ui',
    category: 'casino',
    name: 'UI дизайн',
    description: 'Визуальный дизайн всех ключевых страниц',
    icon: '🎨',
    price: 12000,
    includes: [
      'Дизайн главной страницы',
      'Дизайн раздела Казино',
      'Дизайн раздела Спорт',
      'Дизайн промоакций',
      'Дизайн личного кабинета',
      'Дизайн форм и модальных окон'
    ]
  },
  {
    id: 'casino-prototyping',
    category: 'casino',
    name: 'Прототипирование и анимация',
    description: 'Интерактивные прототипы, микро-анимации',
    icon: '🎬',
    price: 5500,
    includes: [
      'Интерактивные прототипы (Figma/Adobe XD)',
      'Микро-анимации интерфейса',
      'Анимации переходов между страницами',
      'Анимации состояний компонентов',
      'Анимации обратной связи',
      'Прототипирование мобильной версии'
    ]
  },
  {
    id: 'casino-userflows',
    category: 'casino',
    name: 'Проработка пользовательских потоков',
    description: 'Детальная проработка User Flows, диаграммы',
    icon: '🔄',
    price: 5000,
    includes: [
      'Детальная проработка User Flows',
      'Диаграммы пользовательских сценариев',
      'Прототипирование ключевых сценариев',
      'Usability-тестирование',
      'Оптимизация конверсионных воронок',
      'Подготовка презентации всех флоу'
    ]
  },
  {
    id: 'casino-styleguide',
    category: 'casino',
    name: 'Дизайн-система и Style Guide',
    description: 'Полный Style Guide: цвета, типографика, сетка',
    icon: '📐',
    price: 4000,
    includes: [
      'Полный Style Guide',
      'Цветовая палитра с описанием',
      'Типографическая система',
      'Система отступов и сетка',
      'Правила использования иконок',
      'Правила использования изображений',
      'Тон и копирайтинг'
    ]
  },
  {
    id: 'casino-components',
    category: 'casino',
    name: 'Компонентная библиотека',
    description: 'Библиотека UI компонентов с документацией',
    icon: '🧩',
    price: 6500,
    includes: [
      'Библиотека UI компонентов (кнопки, формы, карточки, модальные окна, навигация, уведомления, Betting Slip, фильтры, промо-баннеры)',
      'Документация компонентов',
      'Варианты состояний компонентов',
      'Интерактивные примеры',
      'Руководство по использованию'
    ]
  },
  {
    id: 'casino-uikit',
    category: 'casino',
    name: 'UI Kit',
    description: 'Готовый UI Kit для разработчиков',
    icon: '📦',
    price: 3500,
    includes: [
      'Готовый UI Kit для разработчиков',
      'Экспорт компонентов (Figma/Code)',
      'Спецификации для разработки',
      'Адаптивные варианты компонентов',
      'Темная/светлая тема (если требуется)'
    ]
  },
  {
    id: 'casino-mobile',
    category: 'casino',
    name: 'Мобильный дизайн',
    description: 'Адаптация дизайна для мобильных устройств',
    icon: '📱',
    price: 5500,
    includes: [
      'Адаптация дизайна для мобильных устройств',
      'Мобильная навигация',
      'Оптимизация для touch-интерфейсов',
      'Мобильные версии ключевых страниц',
      'Прототипирование мобильного опыта'
    ]
  },
  {
    id: 'casino-specialized',
    category: 'casino',
    name: 'Специализированные интерфейсы',
    description: 'Дизайн игровых интерфейсов, Betting Slip, live-ставки',
    icon: '🎮',
    price: 8000,
    includes: [
      'Дизайн игровых интерфейсов (слоты, рулетка, блэкджек, покер)',
      'Дизайн интерфейса ставок (Betting Slip)',
      'Дизайн live-ставок',
      'Дизайн live-казино',
      'Дизайн турниров и соревнований'
    ]
  },
  {
    id: 'casino-additional',
    category: 'casino',
    name: 'Дополнительные услуги казино',
    description: 'Email-шаблоны, push-уведомления, рекламные баннеры',
    icon: '🎯',
    price: 3000,
    includes: [
      'Дизайн email-шаблонов',
      'Дизайн push-уведомлений',
      'Дизайн рекламных баннеров',
      'Дизайн лендингов для промоакций',
      'Дизайн иконок и иллюстраций'
    ]
  },
  // Примеры брендбуков
  {
    id: 'example-despace',
    category: 'examples',
    name: 'DeSpace - Брендбук',
    description: 'Multi-chain DeFi and NFT protocol',
    icon: '📚',
    price: 0,
    example: true,
    link: 'https://drive.google.com/file/d/1KKD4DULNjcslkotaPaFA5XAqdF9o65wX/preview',
    image: 'https://storage.googleapis.com/glide-prod.appspot.com/uploads-v2/atMhuU7NCLlqLlC884Uy/pub/UYDIkI6uoAqzsQaxFRAL.jpg',
    includes: ['UI/UX Design', 'Web design', 'Whitepaper', 'Logotype']
  },
  {
    id: 'example-zoa',
    category: 'examples',
    name: 'ZoA Game - Брендбук',
    description: 'PVP/PVE, Play-to-Earn, NFT-based auto battler',
    icon: '📚',
    price: 0,
    example: true,
    link: 'https://file.notion.so/f/f/402e591d-cc75-4497-9880-4119f459d9be/4f0e5c67-e46b-4085-a60e-da0207d583ad/ZoA_WP_-_18_april_2022(HD).pdf',
    image: 'https://storage.googleapis.com/glide-prod.appspot.com/uploads-v2/atMhuU7NCLlqLlC884Uy/pub/Nm9YYzC0GTBJgiDr9MXk.jpg',
    includes: ['Website', '3D Modeling', 'Pitch Deck', 'Whitepaper']
  },
  {
    id: 'example-prizm',
    category: 'examples',
    name: 'Prizm - Брендбук',
    description: '100% decentralized cryptocurrency',
    icon: '📚',
    price: 0,
    example: true,
    link: 'https://drive.google.com/file/d/1ofkZ6qlpBSMWDvyx5uUnCN0mDZbaFnEl/preview',
    image: 'https://storage.googleapis.com/glide-prod.appspot.com/uploads-v2/atMhuU7NCLlqLlC884Uy/pub/8ugs2FpuqVfWd13F6OdX.jpg',
    includes: ['Website', 'Whitepaper']
  },
  {
    id: 'example-beton',
    category: 'examples',
    name: 'Beton.win - Брендбук',
    description: 'Онлайн-казино и спортивные ставки',
    icon: '📚',
    price: 0,
    example: true,
    link: 'https://drive.google.com/file/d/1S9zc6Xz8X6C1Bhchj0rWUVVuErAPLgby/preview',
    image: 'https://storage.googleapis.com/glide-prod.appspot.com/uploads-v2/atMhuU7NCLlqLlC884Uy/pub/11EBEVmL4DvAlVdCRhyp.jpg',
    includes: ['Brandbook', 'Web design']
  },
  {
    id: 'example-crypton',
    category: 'examples',
    name: 'Crypton - Брендбук',
    description: 'Криптовалютная платформа',
    icon: '📚',
    price: 0,
    example: true,
    link: 'https://drive.google.com/file/d/1PGg7lypGVHVKUDH26D-9x63oWams_xD8/preview',
    image: 'https://storage.googleapis.com/glide-prod.appspot.com/uploads-v2/atMhuU7NCLlqLlC884Uy/pub/tfCvXv3L0PcaE6tqq9rb.jpg',
    includes: ['Brandbook']
  },
  {
    id: 'example-other1',
    category: 'examples',
    name: 'Проект 1 - Брендбук',
    description: 'Пример брендбука',
    icon: '📚',
    price: 0,
    example: true,
    link: 'https://drive.google.com/file/d/1nTd84jo_x8vTs9qBJK9r8aFmBQCj6xUa/preview',
    image: 'https://storage.googleapis.com/glide-prod.appspot.com/uploads-v2/atMhuU7NCLlqLlC884Uy/pub/ItngneqGh9GAbooBiEDA.jpg',
    includes: ['Brandbook']
  },
  {
    id: 'example-other2',
    category: 'examples',
    name: 'Проект 2 - Брендбук',
    description: 'Пример брендбука',
    icon: '📚',
    price: 0,
    example: true,
    link: 'https://drive.google.com/file/d/1C50rdY_rm0J5cV-47U9RnRCMwNIvl2WK/preview',
    image: 'https://storage.googleapis.com/glide-prod.appspot.com/uploads-v2/atMhuU7NCLlqLlC884Uy/pub/QdW0ph5hrFybB92Qb9J4.jpg',
    includes: ['Brandbook']
  },
  {
    id: 'example-other3',
    category: 'examples',
    name: 'Проект 3 - Брендбук',
    description: 'Пример брендбука',
    icon: '📚',
    price: 0,
    example: true,
    link: 'https://drive.google.com/file/d/196UTGgiQ3JOt7BcaEO36Rz_76CaRlwco/preview',
    image: 'https://storage.googleapis.com/glide-prod.appspot.com/uploads-v2/atMhuU7NCLlqLlC884Uy/pub/2OLzEvsDBxFZhPtkDAuB.jpg',
    includes: ['Brandbook']
  },
  {
    id: 'example-other4',
    category: 'examples',
    name: 'Проект 4 - Брендбук',
    description: 'Пример брендбука',
    icon: '📚',
    price: 0,
    example: true,
    link: 'https://drive.google.com/file/d/1NBVfVuCuBX80rQO1J2bUXPbV-YxujeiM/preview',
    image: 'https://storage.googleapis.com/glide-prod.appspot.com/uploads-v2/atMhuU7NCLlqLlC884Uy/pub/H4h57H3M4i000SiwEqZW.jpg',
    includes: ['Brandbook']
  },
  {
    id: 'example-other5',
    category: 'examples',
    name: 'Проект 5 - Брендбук',
    description: 'Пример брендбука',
    icon: '📚',
    price: 0,
    example: true,
    link: 'https://drive.google.com/file/d/15GMcw6Eex56btUAAgk12uzaAp-f2Ww6d/preview',
    image: 'https://storage.googleapis.com/glide-prod.appspot.com/uploads-v2/atMhuU7NCLlqLlC884Uy/pub/qAFn9FKTsEK7xI1Wett2.jpeg',
    includes: ['Brandbook']
  }
];

export type Currency = 'EUR' | 'USD' | 'RUB';

export interface ExchangeRates {
  EUR: { USD: number; RUB: number };
  USD: { EUR: number; RUB: number };
  RUB: { EUR: number; USD: number };
}

export const exchangeRates: ExchangeRates = {
  EUR: { USD: 1.10, RUB: 100 },
  USD: { EUR: 0.91, RUB: 91 },
  RUB: { EUR: 0.01, USD: 0.011 }
};

export interface CartItem extends Service {
  basePrice: number;
}
