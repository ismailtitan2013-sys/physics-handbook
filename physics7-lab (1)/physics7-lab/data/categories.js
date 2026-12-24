/**
 * Категории курса физики за 7 класс (российская программа)
 * Расположены строго по порядку возрастания сложности.
 * Вы можете легко менять названия, описания, цвета и иконки.
 */
window.PHYSICS_CATEGORIES = [
  {
    id: 'measurements',
    order: 1,
    title: 'Измерения и единицы',
    shortTitle: 'Измерения',
    icon: '📏',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.14)',
    description: 'Цена деления, погрешность приборов и перевод единиц в систему СИ.'
  },
  {
    id: 'motion',
    order: 2,
    title: 'Механическое движение',
    shortTitle: 'Движение',
    icon: '🚀',
    accent: '#2dd4bf',
    accentSoft: 'rgba(45, 212, 191, 0.14)',
    description: 'Скорость, путь, время и средняя скорость на всём маршруте.'
  },
  {
    id: 'density',
    order: 3,
    title: 'Масса и плотность',
    shortTitle: 'Плотность',
    icon: '🧊',
    accent: '#818cf8',
    accentSoft: 'rgba(129, 140, 248, 0.14)',
    description: 'Как связаны масса, объём и плотность любого вещества.'
  },
  {
    id: 'forces',
    order: 4,
    title: 'Силы в природе',
    shortTitle: 'Силы',
    icon: '🧲',
    accent: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.14)',
    description: 'Сила тяжести, вес, закон Гука, трение и равнодействующая.'
  },
  {
    id: 'pressure',
    order: 5,
    title: 'Давление',
    shortTitle: 'Давление',
    icon: '💧',
    accent: '#0ea5e9',
    accentSoft: 'rgba(14, 165, 233, 0.14)',
    description: 'Давление твёрдых тел, жидкостей и гидравлический пресс.'
  },
  {
    id: 'archimedes',
    order: 6,
    title: 'Закон Архимеда и плавание',
    shortTitle: 'Архимед',
    icon: '⚓',
    accent: '#06b6d4',
    accentSoft: 'rgba(6, 182, 212, 0.14)',
    description: 'Выталкивающая сила, вес в жидкости и условия плавания тел.'
  },
  {
    id: 'energy',
    order: 7,
    title: 'Работа, мощность, энергия',
    shortTitle: 'Энергия',
    icon: '⚡',
    accent: '#a78bfa',
    accentSoft: 'rgba(167, 139, 250, 0.14)',
    description: 'Механическая работа, мощность, потенциальная и кинетическая энергия.'
  },
  {
    id: 'mechanisms',
    order: 8,
    title: 'Простые механизмы и КПД',
    shortTitle: 'Механизмы',
    icon: '⚙️',
    accent: '#fb923c',
    accentSoft: 'rgba(251, 146, 60, 0.14)',
    description: 'Рычаг, блоки, наклонная плоскость, момент силы и коэффициент полезного действия.'
  }
];
