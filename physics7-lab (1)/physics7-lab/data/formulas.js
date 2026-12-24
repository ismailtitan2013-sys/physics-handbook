/**
 * Полная база формул по физике за 7 класс (российская программа).
 * Упорядочена по категориям и возрастанию сложности.
 *
 * Как добавить свою формулу:
 * 1. Скопируйте любой объект {...} внутри массива ниже.
 * 2. Задайте уникальный id, category (см. data/categories.js), title, latex, plain.
 * 3. Заполните variables, derived, explanation, example и aliases (для умного поиска).
 * 4. Сохраните файл и обновите страницу — формула появится автоматически!
 */
window.PHYSICS_FORMULAS = [
  /* ===================== 1. ИЗМЕРЕНИЯ ===================== */
  {
    id: 'scale-division',
    category: 'measurements',
    difficulty: 1,
    title: 'Цена деления прибора',
    shortName: 'Цена деления',
    latex: 'C = \\frac{b - a}{n}',
    plain: 'C = (b − a) / n',
    summary: 'Показывает, сколько единиц величины соответствует одному самому маленькому промежутку на шкале.',
    explanation: 'Возьми два ближайших подписанных числа на шкале прибора (меньшее a и большее b). Вычти из большего меньшее и раздели на количество промежутков (не чёрточек!) между ними. Именно промежутки считают, как этажи между лестничными площадками.',
    aliases: ['цена деления', 'шкала', 'прибор', 'деление', 'цд', 'линейка', 'термометр', 'мензурка', 'измерение'],
    variables: [
      { key: 'C', symbol: 'C', latex: 'C', name: 'Цена деления', unit: 'ед. прибора', default: 1 },
      { key: 'b', symbol: 'b', latex: 'b', name: 'Большее число на шкале', unit: 'ед. прибора', default: 20 },
      { key: 'a', symbol: 'a', latex: 'a', name: 'Меньшее число на шкале', unit: 'ед. прибора', default: 10 },
      { key: 'n', symbol: 'n', latex: 'n', name: 'Число промежутков между a и b', unit: 'шт.', default: 10 }
    ],
    derived: [
      { target: 'C', label: 'Цена деления', latex: 'C = \\frac{b - a}{n}', plain: 'C = (b − a) / n', compute: (v) => (v.b - v.a) / v.n, formulaText: (v) => `(${v.b} − ${v.a}) / ${v.n}` },
      { target: 'n', label: 'Число промежутков', latex: 'n = \\frac{b - a}{C}', plain: 'n = (b − a) / C', compute: (v) => (v.b - v.a) / v.C, formulaText: (v) => `(${v.b} − ${v.a}) / ${v.C}` }
    ],
    example: {
      given: 'На мензурке между отметками 40 мл и 60 мл находится 5 промежутков. Найдите цену деления.',
      steps: ['b = 60 мл, a = 40 мл, n = 5', 'C = (60 − 40) / 5 = 20 / 5 = 4 мл'],
      answer: '4 мл'
    }
  },
  {
    id: 'measurement-error',
    category: 'measurements',
    difficulty: 1,
    title: 'Погрешность измерения',
    shortName: 'Погрешность',
    latex: '\\Delta = \\frac{C}{2}',
    plain: 'Δ = C / 2',
    summary: 'Максимальная неточность при одном измерении школьным прибором.',
    explanation: 'Даже самый внимательный человек может ошибиться на полделения, когда смотрит на шкалу. Поэтому в 7 классе погрешность измерения принимают равной половине цены деления прибора. Результат записывают так: x = (измеренное ± Δ) ед.',
    aliases: ['погрешность', 'дельта', 'точность', 'ошибка измерения', 'Δ'],
    variables: [
      { key: 'D', symbol: 'Δ', latex: '\\Delta', name: 'Погрешность измерения', unit: 'ед. прибора', default: 0.5 },
      { key: 'C', symbol: 'C', latex: 'C', name: 'Цена деления прибора', unit: 'ед. прибора', default: 1 }
    ],
    derived: [
      { target: 'D', label: 'Погрешность', latex: '\\Delta = \\frac{C}{2}', plain: 'Δ = C / 2', compute: (v) => v.C / 2, formulaText: (v) => `${v.C} / 2` },
      { target: 'C', label: 'Цена деления', latex: 'C = 2\\Delta', plain: 'C = 2 · Δ', compute: (v) => 2 * v.D, formulaText: (v) => `2 · ${v.D}` }
    ],
    example: {
      given: 'Цена деления линейки равна 1 мм. Какова погрешность измерения длины?',
      steps: ['C = 1 мм', 'Δ = C / 2 = 1 / 2 = 0,5 мм'],
      answer: '0,5 мм'
    }
  },

  /* ===================== 2. МЕХАНИЧЕСКОЕ ДВИЖЕНИЕ ===================== */
  {
    id: 'speed-main',
    category: 'motion',
    difficulty: 1,
    title: 'Скорость равномерного движения',
    shortName: 'Скорость',
    latex: 'v = \\frac{s}{t}',
    plain: 'v = s / t',
    summary: 'Показывает, какой путь проходит тело за одну секунду (или час).',
    explanation: 'Скорость — это «темп» движения. Если велосипедист проезжает 10 метров за 2 секунды, то за каждую секунду он проезжает 5 метров. Запомни «волшебный треугольник»: сверху s, снизу v и t. Закрой пальцем то, что ищешь!',
    aliases: ['скорость', 'как найти скорость', 'путь', 'время', 'равномерное движение', 'быстрота', 'v=s/t', 'км/ч', 'м/с'],
    variables: [
      { key: 'v', symbol: 'v', latex: 'v', name: 'Скорость', unit: 'м/с', default: 5 },
      { key: 's', symbol: 's', latex: 's', name: 'Путь', unit: 'м', default: 100 },
      { key: 't', symbol: 't', latex: 't', name: 'Время', unit: 'с', default: 20 }
    ],
    derived: [
      { target: 'v', label: 'Скорость', latex: 'v = \\frac{s}{t}', plain: 'v = s / t', compute: (v) => v.s / v.t, formulaText: (v) => `${v.s} / ${v.t}` },
      { target: 's', label: 'Путь', latex: 's = v \\cdot t', plain: 's = v · t', compute: (v) => v.v * v.t, formulaText: (v) => `${v.v} · ${v.t}` },
      { target: 't', label: 'Время', latex: 't = \\frac{s}{v}', plain: 't = s / v', compute: (v) => v.s / v.v, formulaText: (v) => `${v.s} / ${v.v}` }
    ],
    example: {
      given: 'Поезд проехал 300 м за 15 с с постоянной скоростью. Найдите скорость поезда.',
      steps: ['s = 300 м, t = 15 с', 'v = s / t = 300 / 15 = 20 м/с (или 72 км/ч)'],
      answer: '20 м/с'
    }
  },
  {
    id: 'average-speed',
    category: 'motion',
    difficulty: 2,
    title: 'Средняя скорость на всём пути',
    shortName: 'Средняя скорость',
    latex: 'v_{\\text{ср}} = \\frac{s_{\\text{общ}}}{t_{\\text{общ}}} = \\frac{s_1 + s_2}{t_1 + t_2}',
    plain: 'vср = (s1 + s2) / (t1 + t2)',
    summary: 'Главное правило неравномерного движения: ВЕСЬ путь делим на ВСЁ время!',
    explanation: 'Самая частая ловушка на контрольных! Нельзя просто сложить две скорости и разделить на 2 (кроме редкого случая, когда времена участков равны). Нужно честно сложить все пройденные метры и разделить на всё потраченное время, включая остановки.',
    aliases: ['средняя скорость', 'весь путь', 'неравномерное движение', 'vср', 'остановка', 'два участка'],
    variables: [
      { key: 'v', symbol: 'vср', latex: 'v_{\\text{ср}}', name: 'Средняя скорость', unit: 'м/с', default: 4 },
      { key: 's1', symbol: 's₁', latex: 's_1', name: 'Первый участок пути', unit: 'м', default: 120 },
      { key: 's2', symbol: 's₂', latex: 's_2', name: 'Второй участок пути', unit: 'м', default: 80 },
      { key: 't1', symbol: 't₁', latex: 't_1', name: 'Время первого участка', unit: 'с', default: 30 },
      { key: 't2', symbol: 't₂', latex: 't_2', name: 'Время второго участка', unit: 'с', default: 20 }
    ],
    derived: [
      { target: 'v', label: 'Средняя скорость', latex: 'v_{\\text{ср}} = \\frac{s_1 + s_2}{t_1 + t_2}', plain: 'vср = (s1 + s2) / (t1 + t2)', compute: (v) => (v.s1 + v.s2) / (v.t1 + v.t2), formulaText: (v) => `(${v.s1} + ${v.s2}) / (${v.t1} + ${v.t2})` }
    ],
    example: {
      given: 'Турист прошёл 120 м за 30 с, а потом ещё 80 м за 20 с. Найдите среднюю скорость.',
      steps: ['sобщ = 120 + 80 = 200 м', 'tобщ = 30 + 20 = 50 с', 'vср = 200 / 50 = 4 м/с'],
      answer: '4 м/с'
    }
  },

  /* ===================== 3. МАССА И ПЛОТНОСТЬ ===================== */
  {
    id: 'density-main',
    category: 'density',
    difficulty: 2,
    title: 'Плотность вещества',
    shortName: 'Плотность',
    latex: '\\rho = \\frac{m}{V}',
    plain: 'ρ = m / V',
    summary: 'Показывает, сколько килограммов вещества помещается в одном кубическом метре.',
    explanation: 'Почему кусок железа тяжелее такого же по размеру куска дерева? Потому что у железа больше плотность! Плотность ρ («ро») — это паспорт вещества: по ней можно даже отличить настоящее золото от подделки. Не путай греческую ρ с латинской p (давление)!',
    aliases: ['плотность', 'ро', 'буква p с хвостиком', 'масса', 'объём', 'объем', 'как найти плотность', 'как найти массу', 'ρ=m/V'],
    variables: [
      { key: 'rho', symbol: 'ρ', latex: '\\rho', name: 'Плотность', unit: 'кг/м³', default: 1000 },
      { key: 'm', symbol: 'm', latex: 'm', name: 'Масса', unit: 'кг', default: 5 },
      { key: 'V', symbol: 'V', latex: 'V', name: 'Объём', unit: 'м³', default: 0.005 }
    ],
    derived: [
      { target: 'rho', label: 'Плотность', latex: '\\rho = \\frac{m}{V}', plain: 'ρ = m / V', compute: (v) => v.m / v.V, formulaText: (v) => `${v.m} / ${v.V}` },
      { target: 'm', label: 'Масса', latex: 'm = \\rho \\cdot V', plain: 'm = ρ · V', compute: (v) => v.rho * v.V, formulaText: (v) => `${v.rho} · ${v.V}` },
      { target: 'V', label: 'Объём', latex: 'V = \\frac{m}{\\rho}', plain: 'V = m / ρ', compute: (v) => v.m / v.rho, formulaText: (v) => `${v.m} / ${v.rho}` }
    ],
    example: {
      given: 'Брусок объёмом 0,002 м³ имеет массу 5,4 кг. Найдите плотность материала.',
      steps: ['m = 5,4 кг, V = 0,002 м³', 'ρ = m / V = 5,4 / 0,002 = 2700 кг/м³ (это алюминий!)'],
      answer: '2700 кг/м³'
    }
  },
  {
    id: 'volume-box',
    category: 'density',
    difficulty: 1,
    title: 'Объём прямоугольного параллелепипеда',
    shortName: 'Объём бруска',
    latex: 'V = a \\cdot b \\cdot c',
    plain: 'V = a · b · c',
    summary: 'Перемножаем длину, ширину и высоту — обязательно в одинаковых единицах (лучше в метрах).',
    explanation: 'Представь, что ты укладываешь кубики со стороной 1 см в коробку: сначала один слой (a · b), потом повторяешь его c раз вверх. Вот и весь объём! Главное — перед умножением переведи всё в метры (для м³) или в сантиметры (для см³).',
    aliases: ['объём', 'объем', 'параллелепипед', 'брусок', 'коробка', 'длина ширина высота', 'V=abc'],
    variables: [
      { key: 'V', symbol: 'V', latex: 'V', name: 'Объём', unit: 'м³', default: 0.006 },
      { key: 'a', symbol: 'a', latex: 'a', name: 'Длина', unit: 'м', default: 0.3 },
      { key: 'b', symbol: 'b', latex: 'b', name: 'Ширина', unit: 'м', default: 0.2 },
      { key: 'c', symbol: 'c', latex: 'c', name: 'Высота', unit: 'м', default: 0.1 }
    ],
    derived: [
      { target: 'V', label: 'Объём', latex: 'V = a \\cdot b \\cdot c', plain: 'V = a · b · c', compute: (v) => v.a * v.b * v.c, formulaText: (v) => `${v.a} · ${v.b} · ${v.c}` },
      { target: 'c', label: 'Высота', latex: 'c = \\frac{V}{a \\cdot b}', plain: 'c = V / (a · b)', compute: (v) => v.V / (v.a * v.b), formulaText: (v) => `${v.V} / (${v.a} · ${v.b})` }
    ],
    example: {
      given: 'Найдите объём кирпича со сторонами 25 см, 12 см и 6 см в м³.',
      steps: ['Переведём в метры: a = 0,25 м, b = 0,12 м, c = 0,06 м', 'V = 0,25 · 0,12 · 0,06 = 0,0018 м³'],
      answer: '0,0018 м³'
    }
  },

  /* ===================== 4. СИЛЫ В ПРИРОДЕ ===================== */
  {
    id: 'gravity-force',
    category: 'forces',
    difficulty: 2,
    title: 'Сила тяжести',
    shortName: 'Сила тяжести',
    latex: 'F_{\\text{т}} = m \\cdot g',
    plain: 'Fт = m · g',
    summary: 'Сила, с которой Земля притягивает к себе любое тело.',
    explanation: 'У поверхности Земли коэффициент g ≈ 9,8 Н/кг (в школьных задачах часто берут 10 Н/кг). Это значит, что на каждый килограмм массы Земля тянет с силой около 10 ньютонов. Сила тяжести всегда направлена вертикально вниз к центру Земли.',
    aliases: ['сила тяжести', 'тяжесть', 'притяжение', 'ньютон', 'масса', 'F=mg', 'g=9.8', 'g=10', 'земля'],
    variables: [
      { key: 'F', symbol: 'Fт', latex: 'F_{\\text{т}}', name: 'Сила тяжести', unit: 'Н', default: 50 },
      { key: 'm', symbol: 'm', latex: 'm', name: 'Масса тела', unit: 'кг', default: 5 },
      { key: 'g', symbol: 'g', latex: 'g', name: 'Ускорение свободного падения', unit: 'Н/кг', default: 10 }
    ],
    derived: [
      { target: 'F', label: 'Сила тяжести', latex: 'F_{\\text{т}} = m \\cdot g', plain: 'Fт = m · g', compute: (v) => v.m * v.g, formulaText: (v) => `${v.m} · ${v.g}` },
      { target: 'm', label: 'Масса тела', latex: 'm = \\frac{F_{\\text{т}}}{g}', plain: 'm = Fт / g', compute: (v) => v.F / v.g, formulaText: (v) => `${v.F} / ${v.g}` }
    ],
    example: {
      given: 'Какая сила тяжести действует на рюкзак массой 6 кг? Принять g = 10 Н/кг.',
      steps: ['m = 6 кг, g = 10 Н/кг', 'Fт = m · g = 6 · 10 = 60 Н'],
      answer: '60 Н'
    }
  },
  {
    id: 'weight-rest',
    category: 'forces',
    difficulty: 2,
    title: 'Вес покоящегося тела',
    shortName: 'Вес тела',
    latex: 'P = m \\cdot g',
    plain: 'P = m · g',
    summary: 'Сила, с которой тело давит на опору или растягивает подвес.',
    explanation: 'Важное отличие! Сила тяжести Fт приложена к самому телу (тянет его к Земле). А вес P приложен к опоре или верёвке! Когда тело спокойно лежит на столе, их значения совпадают: P = mg. А в падении (в невесомости) вес P = 0, хотя сила тяжести никуда не делась!',
    aliases: ['вес', 'вес тела', 'P=mg', 'опора', 'подвес', 'невесомость', 'чем вес отличается от массы'],
    variables: [
      { key: 'P', symbol: 'P', latex: 'P', name: 'Вес тела', unit: 'Н', default: 600 },
      { key: 'm', symbol: 'm', latex: 'm', name: 'Масса тела', unit: 'кг', default: 60 },
      { key: 'g', symbol: 'g', latex: 'g', name: 'Коэффициент g', unit: 'Н/кг', default: 10 }
    ],
    derived: [
      { target: 'P', label: 'Вес тела', latex: 'P = m \\cdot g', plain: 'P = m · g', compute: (v) => v.m * v.g, formulaText: (v) => `${v.m} · ${v.g}` },
      { target: 'm', label: 'Масса', latex: 'm = \\frac{P}{g}', plain: 'm = P / g', compute: (v) => v.P / v.g, formulaText: (v) => `${v.P} / ${v.g}` }
    ],
    example: {
      given: 'Ученик массой 50 кг стоит на полу. Каков его вес (g = 10 Н/кг)?',
      steps: ['m = 50 кг, g = 10 Н/кг', 'P = m · g = 50 · 10 = 500 Н'],
      answer: '500 Н'
    }
  },
  {
    id: 'hooke-law',
    category: 'forces',
    difficulty: 3,
    title: 'Закон Гука (сила упругости)',
    shortName: 'Закон Гука',
    latex: 'F_{\\text{упр}} = k \\cdot \\Delta l',
    plain: 'Fупр = k · Δl',
    summary: 'Чем сильнее растянуть или сжать пружину, тем сильнее она сопротивляется.',
    explanation: 'Роберт Гук открыл простое правило: сила упругости прямо пропорциональна удлинению Δl (насколько пружина стала длиннее или короче). Буква k — жёсткость пружины (в Н/м): у толстой пружины k огромное, у тонкой резинки — маленькое.',
    aliases: ['закон гука', 'гук', 'сила упругости', 'пружина', 'удлинение', 'жесткость', 'жёсткость', 'F=kx', 'F=kΔl', 'деформация'],
    variables: [
      { key: 'F', symbol: 'Fупр', latex: 'F_{\\text{упр}}', name: 'Сила упругости', unit: 'Н', default: 20 },
      { key: 'k', symbol: 'k', latex: 'k', name: 'Жёсткость пружины', unit: 'Н/м', default: 400 },
      { key: 'dl', symbol: 'Δl', latex: '\\Delta l', name: 'Удлинение пружины', unit: 'м', default: 0.05 }
    ],
    derived: [
      { target: 'F', label: 'Сила упругости', latex: 'F_{\\text{упр}} = k \\cdot \\Delta l', plain: 'Fупр = k · Δl', compute: (v) => v.k * v.dl, formulaText: (v) => `${v.k} · ${v.dl}` },
      { target: 'k', label: 'Жёсткость', latex: 'k = \\frac{F_{\\text{упр}}}{\\Delta l}', plain: 'k = Fупр / Δl', compute: (v) => v.F / v.dl, formulaText: (v) => `${v.F} / ${v.dl}` },
      { target: 'dl', label: 'Удлинение', latex: '\\Delta l = \\frac{F_{\\text{упр}}}{k}', plain: 'Δl = Fупр / k', compute: (v) => v.F / v.k, formulaText: (v) => `${v.F} / ${v.k}` }
    ],
    example: {
      given: 'Пружину жёсткостью 200 Н/м растянули на 5 см. Какая сила упругости возникла?',
      steps: ['Переведём удлинение: Δl = 5 см = 0,05 м', 'Fупр = k · Δl = 200 · 0,05 = 10 Н'],
      answer: '10 Н'
    }
  },
  {
    id: 'net-force-same',
    category: 'forces',
    difficulty: 2,
    title: 'Равнодействующая (в одну сторону)',
    shortName: 'Сумма сил',
    latex: 'R = F_1 + F_2',
    plain: 'R = F₁ + F₂',
    summary: 'Если две силы тянут тело в одном направлении — они складываются.',
    explanation: 'Представь, что ты и друг вместе толкаете диван в одну сторону. Ваши усилия помогают друг другу, поэтому общая (равнодействующая) сила равна сумме ваших сил и направлена туда же.',
    aliases: ['равнодействующая', 'сложение сил', 'в одну сторону', 'сумма сил', 'R=F1+F2'],
    variables: [
      { key: 'R', symbol: 'R', latex: 'R', name: 'Равнодействующая сила', unit: 'Н', default: 120 },
      { key: 'F1', symbol: 'F₁', latex: 'F_1', name: 'Первая сила', unit: 'Н', default: 70 },
      { key: 'F2', symbol: 'F₂', latex: 'F_2', name: 'Вторая сила', unit: 'Н', default: 50 }
    ],
    derived: [
      { target: 'R', label: 'Равнодействующая', latex: 'R = F_1 + F_2', plain: 'R = F₁ + F₂', compute: (v) => v.F1 + v.F2, formulaText: (v) => `${v.F1} + ${v.F2}` },
      { target: 'F1', label: 'Первая сила', latex: 'F_1 = R - F_2', plain: 'F₁ = R − F₂', compute: (v) => v.R - v.F2, formulaText: (v) => `${v.R} − ${v.F2}` }
    ],
    example: {
      given: 'Два мальчика толкают санки в одну сторону с силами 40 Н и 55 Н. Найдите равнодействующую.',
      steps: ['Силы направлены в одну сторону → складываем', 'R = 40 + 55 = 95 Н'],
      answer: '95 Н'
    }
  },
  {
    id: 'net-force-opp',
    category: 'forces',
    difficulty: 2,
    title: 'Равнодействующая (противоположно)',
    shortName: 'Разность сил',
    latex: 'R = |F_1 - F_2|',
    plain: 'R = |F₁ − F₂|',
    summary: 'Если силы тянут в разные стороны — побеждает большая с разницей сил.',
    explanation: 'Как в перетягивании каната! Из большей силы вычитаем меньшую. Равнодействующая направлена в сторону той команды, которая тянет сильнее. Если F₁ = F₂, то R = 0 — тело покоится или движется равномерно.',
    aliases: ['равнодействующая', 'противоположные силы', 'канат', 'разность сил', 'в разные стороны', 'R=F1-F2'],
    variables: [
      { key: 'R', symbol: 'R', latex: 'R', name: 'Равнодействующая сила', unit: 'Н', default: 30 },
      { key: 'F1', symbol: 'F₁', latex: 'F_1', name: 'Большая сила', unit: 'Н', default: 80 },
      { key: 'F2', symbol: 'F₂', latex: 'F_2', name: 'Меньшая сила', unit: 'Н', default: 50 }
    ],
    derived: [
      { target: 'R', label: 'Равнодействующая', latex: 'R = |F_1 - F_2|', plain: 'R = |F₁ − F₂|', compute: (v) => Math.abs(v.F1 - v.F2), formulaText: (v) => `|${v.F1} − ${v.F2}|` }
    ],
    example: {
      given: 'На тело действуют силы 120 Н вправо и 85 Н влево. Найдите равнодействующую и её направление.',
      steps: ['Силы противоположны → вычитаем', 'R = 120 − 85 = 35 Н (вправо)'],
      answer: '35 Н вправо'
    }
  },
  {
    id: 'friction-force',
    category: 'forces',
    difficulty: 3,
    title: 'Сила трения скольжения',
    shortName: 'Сила трения',
    latex: 'F_{\\text{тр}} = \\mu \\cdot N',
    plain: 'Fтр = μ · N',
    summary: 'Мешает скольжению и всегда направлена против движения тела.',
    explanation: 'Чем сильнее тело прижато к полу (сила реакции опоры N; на горизонтальной поверхности N = mg) и чем более шершавые поверхности (коэффициент трения μ «мю»), тем больше трение. А вот от площади соприкосновения сила трения почти не зависит!',
    aliases: ['сила трения', 'трение', 'мю', 'скольжение', 'Fтр=μN', 'μ', 'торможение'],
    variables: [
      { key: 'F', symbol: 'Fтр', latex: 'F_{\\text{тр}}', name: 'Сила трения', unit: 'Н', default: 15 },
      { key: 'mu', symbol: 'μ', latex: '\\mu', name: 'Коэффициент трения', unit: 'без ед.', default: 0.3 },
      { key: 'N', symbol: 'N', latex: 'N', name: 'Сила реакции опоры (на полу N = mg)', unit: 'Н', default: 50 }
    ],
    derived: [
      { target: 'F', label: 'Сила трения', latex: 'F_{\\text{тр}} = \\mu \\cdot N', plain: 'Fтр = μ · N', compute: (v) => v.mu * v.N, formulaText: (v) => `${v.mu} · ${v.N}` },
      { target: 'mu', label: 'Коэффициент трения', latex: '\\mu = \\frac{F_{\\text{тр}}}{N}', plain: 'μ = Fтр / N', compute: (v) => v.F / v.N, formulaText: (v) => `${v.F} / ${v.N}` },
      { target: 'N', label: 'Сила реакции', latex: 'N = \\frac{F_{\\text{тр}}}{\\mu}', plain: 'N = Fтр / μ', compute: (v) => v.F / v.mu, formulaText: (v) => `${v.F} / ${v.mu}` }
    ],
    example: {
      given: 'Деревянный брусок массой 2 кг скользит по столу (μ = 0,25, g = 10 Н/кг). Найдите силу трения.',
      steps: ['N = mg = 2 · 10 = 20 Н', 'Fтр = μ · N = 0,25 · 20 = 5 Н'],
      answer: '5 Н'
    }
  },

  /* ===================== 5. ДАВЛЕНИЕ ===================== */
  {
    id: 'pressure-solid',
    category: 'pressure',
    difficulty: 2,
    title: 'Давление твёрдых тел',
    shortName: 'Давление',
    latex: 'p = \\frac{F}{S}',
    plain: 'p = F / S',
    summary: 'Показывает, какая сила давит на каждый квадратный метр поверхности.',
    explanation: 'Почему лыжник не проваливается в снег, а иголка легко прокалывает бумагу? Всё решает площадь опоры S! Чем меньше площадь при той же силе, тем выше давление. Измеряется в паскалях (1 Па = 1 Н/м²). Не путай маленькую p с греческой ρ (плотность)!',
    aliases: ['давление', 'паскаль', 'сила давления', 'площадь опоры', 'p=F/S', 'как найти давление', 'твердые тела'],
    variables: [
      { key: 'p', symbol: 'p', latex: 'p', name: 'Давление', unit: 'Па', default: 5000 },
      { key: 'F', symbol: 'F', latex: 'F', name: 'Сила давления', unit: 'Н', default: 600 },
      { key: 'S', symbol: 'S', latex: 'S', name: 'Площадь опоры', unit: 'м²', default: 0.12 }
    ],
    derived: [
      { target: 'p', label: 'Давление', latex: 'p = \\frac{F}{S}', plain: 'p = F / S', compute: (v) => v.F / v.S, formulaText: (v) => `${v.F} / ${v.S}` },
      { target: 'F', label: 'Сила давления', latex: 'F = p \\cdot S', plain: 'F = p · S', compute: (v) => v.p * v.S, formulaText: (v) => `${v.p} · ${v.S}` },
      { target: 'S', label: 'Площадь опоры', latex: 'S = \\frac{F}{p}', plain: 'S = F / p', compute: (v) => v.F / v.p, formulaText: (v) => `${v.F} / ${v.p}` }
    ],
    example: {
      given: 'Человек весом 600 Н стоит на лыжах общей площадью 0,3 м². Найдите давление на снег.',
      steps: ['F = 600 Н, S = 0,3 м²', 'p = F / S = 600 / 0,3 = 2000 Па = 2 кПа'],
      answer: '2 кПа'
    }
  },
  {
    id: 'hydrostatic-pressure',
    category: 'pressure',
    difficulty: 3,
    title: 'Гидростатическое давление жидкости',
    shortName: 'Давление жидкости',
    latex: 'p = \\rho \\cdot g \\cdot h',
    plain: 'p = ρ · g · h',
    summary: 'Давление внутри жидкости зависит только от её плотности и глубины — не от формы сосуда!',
    explanation: 'Удивительный факт: на глубине 10 м в океане и на глубине 10 м в узкой вертикальной трубке давление воды абсолютно одинаково! Оно растёт с глубиной h и пропорционально плотности жидкости ρ.',
    aliases: ['давление жидкости', 'гидростатическое давление', 'глубина', 'p=ρgh', 'столб жидкости', 'сообщающиеся сосуды', 'давление воды'],
    variables: [
      { key: 'p', symbol: 'p', latex: 'p', name: 'Давление жидкости', unit: 'Па', default: 50000 },
      { key: 'rho', symbol: 'ρ', latex: '\\rho', name: 'Плотность жидкости', unit: 'кг/м³', default: 1000 },
      { key: 'g', symbol: 'g', latex: 'g', name: 'Коэффициент g', unit: 'Н/кг', default: 10 },
      { key: 'h', symbol: 'h', latex: 'h', name: 'Глубина', unit: 'м', default: 5 }
    ],
    derived: [
      { target: 'p', label: 'Давление', latex: 'p = \\rho g h', plain: 'p = ρ · g · h', compute: (v) => v.rho * v.g * v.h, formulaText: (v) => `${v.rho} · ${v.g} · ${v.h}` },
      { target: 'h', label: 'Глубина', latex: 'h = \\frac{p}{\\rho g}', plain: 'h = p / (ρ · g)', compute: (v) => v.p / (v.rho * v.g), formulaText: (v) => `${v.p} / (${v.rho} · ${v.g})` },
      { target: 'rho', label: 'Плотность', latex: '\\rho = \\frac{p}{g h}', plain: 'ρ = p / (g · h)', compute: (v) => v.p / (v.g * v.h), formulaText: (v) => `${v.p} / (${v.g} · ${v.h})` }
    ],
    example: {
      given: 'Найдите давление воды на дне бассейна глубиной 4 м (ρ = 1000 кг/м³, g = 10 Н/кг).',
      steps: ['p = ρ · g · h', 'p = 1000 · 10 · 4 = 40 000 Па = 40 кПа'],
      answer: '40 кПа'
    }
  },
  {
    id: 'hydraulic-press',
    category: 'pressure',
    difficulty: 4,
    title: 'Гидравлический пресс (закон Паскаля)',
    shortName: 'Гидравлический пресс',
    latex: '\\frac{F_2}{F_1} = \\frac{S_2}{S_1}',
    plain: 'F₂ / F₁ = S₂ / S₁',
    summary: 'Во сколько раз площадь большого поршня больше малого — во столько раз выигрываем в силе!',
    explanation: 'По закону Паскаля жидкость передаёт давление во все стороны одинаково. Давим маленькой силой F₁ на узкий поршень S₁ — и широкий поршень S₂ поднимает тяжёлую машину с огромной силой F₂!',
    aliases: ['гидравлический пресс', 'закон паскаля', 'поршень', 'выигрыш в силе', 'домкрат', 'F2/F1=S2/S1'],
    variables: [
      { key: 'F1', symbol: 'F₁', latex: 'F_1', name: 'Сила на малом поршне', unit: 'Н', default: 50 },
      { key: 'S1', symbol: 'S₁', latex: 'S_1', name: 'Площадь малого поршня', unit: 'м²', default: 0.01 },
      { key: 'F2', symbol: 'F₂', latex: 'F_2', name: 'Сила на большом поршне', unit: 'Н', default: 1000 },
      { key: 'S2', symbol: 'S₂', latex: 'S_2', name: 'Площадь большого поршня', unit: 'м²', default: 0.2 }
    ],
    derived: [
      { target: 'F2', label: 'Сила F₂', latex: 'F_2 = F_1 \\cdot \\frac{S_2}{S_1}', plain: 'F₂ = F₁ · (S₂ / S₁)', compute: (v) => v.F1 * (v.S2 / v.S1), formulaText: (v) => `${v.F1} · (${v.S2} / ${v.S1})` },
      { target: 'F1', label: 'Сила F₁', latex: 'F_1 = F_2 \\cdot \\frac{S_1}{S_2}', plain: 'F₁ = F₂ · (S₁ / S₂)', compute: (v) => v.F2 * (v.S1 / v.S2), formulaText: (v) => `${v.F2} · (${v.S1} / ${v.S2})` }
    ],
    example: {
      given: 'Площадь малого поршня 10 см², большого — 200 см². На малый действуют силой 100 Н. Какую силу получим на большом?',
      steps: ['Выигрыш в силе: S₂ / S₁ = 200 / 10 = 20 раз', 'F₂ = 100 · 20 = 2000 Н'],
      answer: '2000 Н'
    }
  },

  /* ===================== 6. ЗАКОН АРХИМЕДА ===================== */
  {
    id: 'archimedes-force',
    category: 'archimedes',
    difficulty: 3,
    title: 'Сила Архимеда (выталкивающая сила)',
    shortName: 'Сила Архимеда',
    latex: 'F_{\\text{А}} = \\rho_{\\text{ж}} \\cdot g \\cdot V_{\\text{погр}}',
    plain: 'FА = ρж · g · Vпогр',
    summary: 'Сила, с которой жидкость (или газ) выталкивает погружённое в неё тело вверх.',
    explanation: 'Вот почему в воде так легко поднимать друзей! Осторожно: в формулу ВСЕГДА подставляется плотность ЖИДКОСТИ (не тела!) и объём только погружённой части тела.',
    aliases: ['закон архимеда', 'архимед', 'сила воды', 'выталкивающая сила', 'сила архимеда', 'всплытие', 'плавание', 'Fа=ρgV', 'воздушный шар'],
    variables: [
      { key: 'Fa', symbol: 'FА', latex: 'F_{\\text{А}}', name: 'Сила Архимеда', unit: 'Н', default: 20 },
      { key: 'rho', symbol: 'ρж', latex: '\\rho_{\\text{ж}}', name: 'Плотность жидкости (воды = 1000)', unit: 'кг/м³', default: 1000 },
      { key: 'g', symbol: 'g', latex: 'g', name: 'Коэффициент g', unit: 'Н/кг', default: 10 },
      { key: 'V', symbol: 'Vпогр', latex: 'V_{\\text{погр}}', name: 'Объём погружённой части', unit: 'м³', default: 0.002 }
    ],
    derived: [
      { target: 'Fa', label: 'Сила Архимеда', latex: 'F_{\\text{А}} = \\rho_{\\text{ж}} g V_{\\text{погр}}', plain: 'FА = ρж · g · Vпогр', compute: (v) => v.rho * v.g * v.V, formulaText: (v) => `${v.rho} · ${v.g} · ${v.V}` },
      { target: 'V', label: 'Объём части', latex: 'V_{\\text{погр}} = \\frac{F_{\\text{А}}}{\\rho_{\\text{ж}} g}', plain: 'Vпогр = FА / (ρж · g)', compute: (v) => v.Fa / (v.rho * v.g), formulaText: (v) => `${v.Fa} / (${v.rho} · ${v.g})` },
      { target: 'rho', label: 'Плотность жидкости', latex: '\\rho_{\\text{ж}} = \\frac{F_{\\text{А}}}{g V_{\\text{погр}}}', plain: 'ρж = FА / (g · Vпогр)', compute: (v) => v.Fa / (v.g * v.V), formulaText: (v) => `${v.Fa} / (${v.g} · ${v.V})` }
    ],
    example: {
      given: 'Камень объёмом 0,003 м³ полностью погружён в воду (ρ = 1000 кг/м³). Найдите выталкивающую силу.',
      steps: ['FА = ρж · g · Vпогр', 'FА = 1000 · 10 · 0,003 = 30 Н'],
      answer: '30 Н'
    }
  },
  {
    id: 'weight-in-liquid',
    category: 'archimedes',
    difficulty: 3,
    title: 'Вес тела в жидкости',
    shortName: 'Вес в воде',
    latex: 'P_{\\text{ж}} = P_0 - F_{\\text{А}}',
    plain: 'Pж = P₀ − FА',
    summary: 'В воде тело становится «легче» ровно на величину выталкивающей силы Архимеда.',
    explanation: 'Если подвесить камень к динамометру и опустить в воду, показание прибора уменьшится. Разница между весом в воздухе P₀ и весом в жидкости Pж — это и есть сила Архимеда!',
    aliases: ['вес в жидкости', 'вес в воде', 'динамометр', 'Pж=P0-Fa', 'облегчение в воде'],
    variables: [
      { key: 'Pj', symbol: 'Pж', latex: 'P_{\\text{ж}}', name: 'Вес в жидкости', unit: 'Н', default: 30 },
      { key: 'P0', symbol: 'P₀', latex: 'P_0', name: 'Вес в воздухе', unit: 'Н', default: 50 },
      { key: 'Fa', symbol: 'FА', latex: 'F_{\\text{А}}', name: 'Сила Архимеда', unit: 'Н', default: 20 }
    ],
    derived: [
      { target: 'Pj', label: 'Вес в жидкости', latex: 'P_{\\text{ж}} = P_0 - F_{\\text{А}}', plain: 'Pж = P₀ − FА', compute: (v) => v.P0 - v.Fa, formulaText: (v) => `${v.P0} − ${v.Fa}` },
      { target: 'Fa', label: 'Сила Архимеда', latex: 'F_{\\text{А}} = P_0 - P_{\\text{ж}}', plain: 'FА = P₀ − Pж', compute: (v) => v.P0 - v.Pj, formulaText: (v) => `${v.P0} − ${v.Pj}` }
    ],
    example: {
      given: 'Вес детали в воздухе 45 Н, а в воде 30 Н. Чему равна сила Архимеда?',
      steps: ['FА = P₀ − Pж = 45 − 30 = 15 Н'],
      answer: '15 Н'
    }
  },
  {
    id: 'floating-conditions',
    category: 'archimedes',
    difficulty: 2,
    title: 'Три условия плавания тел',
    shortName: 'Плавание тел',
    latex: '\\rho_{\\text{т}} > \\rho_{\\text{ж}} \\;(\\text{тонет}),\\quad \\rho_{\\text{т}} = \\rho_{\\text{ж}} \\;(\\text{внутри}),\\quad \\rho_{\\text{т}} < \\rho_{\\text{ж}} \\;(\\text{всплывает})',
    plain: 'ρт > ρж — тонет | ρт = ρж — плавает внутри | ρт < ρж — всплывает',
    summary: 'Сравнение силы тяжести и силы Архимеда (или плотностей тела и жидкости).',
    explanation: 'Всё просто: кто тяжелее на 1 кубометр, тот и «побеждает». Железо (7800) тяжелее воды (1000) → тонет. Дерево (600) легче воды → всплывает. А подводная лодка меняет свою среднюю плотность, набирая или выдувая воду из балластных цистерн!',
    aliases: ['условия плавания', 'плавание тел', 'тонет', 'всплывает', 'плавает', 'подводная лодка', 'айсберг', 'корабль'],
    variables: [
      { key: 'rt', symbol: 'ρт', latex: '\\rho_{\\text{т}}', name: 'Плотность тела', unit: 'кг/м³', default: 600 },
      { key: 'rj', symbol: 'ρж', latex: '\\rho_{\\text{ж}}', name: 'Плотность жидкости', unit: 'кг/м³', default: 1000 }
    ],
    derived: [
      { target: 'ratio', label: 'Соотношение ρт / ρж', latex: '\\frac{\\rho_{\\text{т}}}{\\rho_{\\text{ж}}}', plain: 'ρт / ρж', compute: (v) => v.rt / v.rj, formulaText: (v) => `${v.rt} / ${v.rj} (если < 1 — всплывает!)` }
    ],
    example: {
      given: 'Льдина плотностью 900 кг/м³ плавает в воде (1000 кг/м³). Какая её часть под водой?',
      steps: ['ρт / ρж = 900 / 1000 = 0,9 (90%)', 'Поэтому над водой видно всего 10% айсберга!'],
      answer: '90% под водой'
    }
  },

  /* ===================== 7. РАБОТА, МОЩНОСТЬ, ЭНЕРГИЯ ===================== */
  {
    id: 'mechanical-work',
    category: 'energy',
    difficulty: 2,
    title: 'Механическая работа',
    shortName: 'Работа',
    latex: 'A = F \\cdot s',
    plain: 'A = F · s',
    summary: 'Совершается только тогда, когда на тело действует сила И оно движется вдоль неё.',
    explanation: 'Держать тяжёлый чемодан на месте — устанешь, но механическая работа в физике равна НУЛЮ, потому что путь s = 0! Работа измеряется в джоулях (1 Дж = 1 Н·м). Чтобы поднять тело весом 1 Н на 1 метр, нужно совершить 1 Дж работы.',
    aliases: ['работа', 'механическая работа', 'джоуль', 'A=Fs', 'как найти работу'],
    variables: [
      { key: 'A', symbol: 'A', latex: 'A', name: 'Работа', unit: 'Дж', default: 400 },
      { key: 'F', symbol: 'F', latex: 'F', name: 'Сила', unit: 'Н', default: 80 },
      { key: 's', symbol: 's', latex: 's', name: 'Путь (перемещение)', unit: 'м', default: 5 }
    ],
    derived: [
      { target: 'A', label: 'Работа', latex: 'A = F \\cdot s', plain: 'A = F · s', compute: (v) => v.F * v.s, formulaText: (v) => `${v.F} · ${v.s}` },
      { target: 'F', label: 'Сила', latex: 'F = \\frac{A}{s}', plain: 'F = A / s', compute: (v) => v.A / v.s, formulaText: (v) => `${v.A} / ${v.s}` },
      { target: 's', label: 'Путь', latex: 's = \\frac{A}{F}', plain: 's = A / F', compute: (v) => v.A / v.F, formulaText: (v) => `${v.A} / ${v.F}` }
    ],
    example: {
      given: 'Трактор тянет прицеп с силой 5000 Н и проезжает 200 м. Какая работа совершена?',
      steps: ['A = F · s = 5000 · 200 = 1 000 000 Дж = 1 МДж'],
      answer: '1 МДж'
    }
  },
  {
    id: 'power-main',
    category: 'energy',
    difficulty: 3,
    title: 'Мощность',
    shortName: 'Мощность',
    latex: 'N = \\frac{A}{t}',
    plain: 'N = A / t',
    summary: 'Показывает, как быстро совершается работа (сколько джоулей в секунду).',
    explanation: 'Забежать на 5 этаж и медленно подняться туда же — работа одинаковая, но при беге мощность намного выше! Измеряется в ваттах (1 Вт = 1 Дж/с). Вторая удобная формула для равномерного движения: N = F · v.',
    aliases: ['мощность', 'ватт', 'N=A/t', 'как найти мощность', 'N=Fv', 'быстрота работы'],
    variables: [
      { key: 'N', symbol: 'N', latex: 'N', name: 'Мощность', unit: 'Вт', default: 500 },
      { key: 'A', symbol: 'A', latex: 'A', name: 'Работа', unit: 'Дж', default: 5000 },
      { key: 't', symbol: 't', latex: 't', name: 'Время', unit: 'с', default: 10 }
    ],
    derived: [
      { target: 'N', label: 'Мощность', latex: 'N = \\frac{A}{t}', plain: 'N = A / t', compute: (v) => v.A / v.t, formulaText: (v) => `${v.A} / ${v.t}` },
      { target: 'A', label: 'Работа', latex: 'A = N \\cdot t', plain: 'A = N · t', compute: (v) => v.N * v.t, formulaText: (v) => `${v.N} · ${v.t}` },
      { target: 't', label: 'Время', latex: 't = \\frac{A}{N}', plain: 't = A / N', compute: (v) => v.A / v.N, formulaText: (v) => `${v.A} / ${v.N}` }
    ],
    example: {
      given: 'Подъёмный кран совершил работу 60 кДж за 30 с. Найдите мощность крана.',
      steps: ['A = 60 кДж = 60 000 Дж, t = 30 с', 'N = 60 000 / 30 = 2000 Вт = 2 кВт'],
      answer: '2 кВт'
    }
  },
  {
    id: 'power-velocity',
    category: 'energy',
    difficulty: 3,
    title: 'Мощность через скорость',
    shortName: 'Мощность (F·v)',
    latex: 'N = F \\cdot v',
    plain: 'N = F · v',
    summary: 'Удобная формула мощности при равномерном движении автомобиля, лодки или поезда.',
    explanation: 'Так как A = F · s, а s / t = v, получаем красивую короткую связь: мощность равна силе тяги, умноженной на скорость движения.',
    aliases: ['мощность через скорость', 'N=Fv', 'сила тяги', 'скорость', 'двигатель'],
    variables: [
      { key: 'N', symbol: 'N', latex: 'N', name: 'Мощность', unit: 'Вт', default: 20000 },
      { key: 'F', symbol: 'F', latex: 'F', name: 'Сила тяги', unit: 'Н', default: 1000 },
      { key: 'v', symbol: 'v', latex: 'v', name: 'Скорость', unit: 'м/с', default: 20 }
    ],
    derived: [
      { target: 'N', label: 'Мощность', latex: 'N = F \\cdot v', plain: 'N = F · v', compute: (v) => v.F * v.v, formulaText: (v) => `${v.F} · ${v.v}` },
      { target: 'F', label: 'Сила тяги', latex: 'F = \\frac{N}{v}', plain: 'F = N / v', compute: (v) => v.N / v.v, formulaText: (v) => `${v.N} / ${v.v}` },
      { target: 'v', label: 'Скорость', latex: 'v = \\frac{N}{F}', plain: 'v = N / F', compute: (v) => v.N / v.F, formulaText: (v) => `${v.N} / ${v.F}` }
    ],
    example: {
      given: 'Автомобиль движется со скоростью 20 м/с с силой тяги 1500 Н. Какую мощность развивает двигатель?',
      steps: ['N = F · v = 1500 · 20 = 30 000 Вт = 30 кВт'],
      answer: '30 кВт'
    }
  },
  {
    id: 'potential-energy',
    category: 'energy',
    difficulty: 3,
    title: 'Потенциальная энергия',
    shortName: 'Потенциальная Eп',
    latex: 'E_{\\text{п}} = m \\cdot g \\cdot h',
    plain: 'Eп = m · g · h',
    summary: 'Энергия поднятого над землёй тела — «запас», который превращается в движение при падении.',
    explanation: 'Чем тяжелее камень и чем выше он лежит на краю обрыва, тем больше у него потенциальной энергии (от лат. potentia — «возможность»). Вода на плотине ГЭС крутит турбины именно за счёт своей потенциальной энергии!',
    aliases: ['потенциальная энергия', 'энергия высоты', 'Eп=mgh', 'высота', 'запас энергии'],
    variables: [
      { key: 'Ep', symbol: 'Eп', latex: 'E_{\\text{п}}', name: 'Потенциальная энергия', unit: 'Дж', default: 200 },
      { key: 'm', symbol: 'm', latex: 'm', name: 'Масса', unit: 'кг', default: 2 },
      { key: 'g', symbol: 'g', latex: 'g', name: 'Коэффициент g', unit: 'Н/кг', default: 10 },
      { key: 'h', symbol: 'h', latex: 'h', name: 'Высота', unit: 'м', default: 10 }
    ],
    derived: [
      { target: 'Ep', label: 'Энергия Eп', latex: 'E_{\\text{п}} = m g h', plain: 'Eп = m · g · h', compute: (v) => v.m * v.g * v.h, formulaText: (v) => `${v.m} · ${v.g} · ${v.h}` },
      { target: 'h', label: 'Высота h', latex: 'h = \\frac{E_{\\text{п}}}{m g}', plain: 'h = Eп / (m · g)', compute: (v) => v.Ep / (v.m * v.g), formulaText: (v) => `${v.Ep} / (${v.m} · ${v.g})` },
      { target: 'm', label: 'Масса m', latex: 'm = \\frac{E_{\\text{п}}}{g h}', plain: 'm = Eп / (g · h)', compute: (v) => v.Ep / (v.g * v.h), formulaText: (v) => `${v.Ep} / (${v.g} · ${v.h})` }
    ],
    example: {
      given: 'Мяч массой 0,5 кг подбросили на высоту 8 м. Найдите его потенциальную энергию.',
      steps: ['Eп = 0,5 · 10 · 8 = 40 Дж'],
      answer: '40 Дж'
    }
  },
  {
    id: 'kinetic-energy',
    category: 'energy',
    difficulty: 4,
    title: 'Кинетическая энергия',
    shortName: 'Кинетическая Eк',
    latex: 'E_{\\text{к}} = \\frac{m \\cdot v^2}{2}',
    plain: 'Eк = m · v² / 2',
    summary: 'Энергия движущегося тела: скорость стоит В КВАДРАТЕ!',
    explanation: 'Запомни важную вещь про квадрат скорости! Если машина поедет всего в 2 раза быстрее, её кинетическая энергия вырастет в 4 раза (2² = 4), и тормозной путь тоже увеличится в 4 раза!',
    aliases: ['кинетическая энергия', 'энергия движения', 'Eк=mv2/2', 'скорость в квадрате', 'энергия'],
    variables: [
      { key: 'Ek', symbol: 'Eк', latex: 'E_{\\text{к}}', name: 'Кинетическая энергия', unit: 'Дж', default: 100 },
      { key: 'm', symbol: 'm', latex: 'm', name: 'Масса', unit: 'кг', default: 2 },
      { key: 'v', symbol: 'v', latex: 'v', name: 'Скорость', unit: 'м/с', default: 10 }
    ],
    derived: [
      { target: 'Ek', label: 'Энергия Eк', latex: 'E_{\\text{к}} = \\frac{m v^2}{2}', plain: 'Eк = m · v² / 2', compute: (v) => (v.m * v.v * v.v) / 2, formulaText: (v) => `${v.m} · ${v.v}² / 2` },
      { target: 'm', label: 'Масса m', latex: 'm = \\frac{2 E_{\\text{к}}}{v^2}', plain: 'm = 2 · Eк / v²', compute: (v) => (2 * v.Ek) / (v.v * v.v), formulaText: (v) => `2 · ${v.Ek} / ${v.v}²` },
      { target: 'v', label: 'Скорость v', latex: 'v = \\sqrt{\\frac{2 E_{\\text{к}}}{m}}', plain: 'v = √(2 · Eк / m)', compute: (v) => Math.sqrt((2 * v.Ek) / v.m), formulaText: (v) => `√(2 · ${v.Ek} / ${v.m})` }
    ],
    example: {
      given: 'Тело массой 4 кг движется со скоростью 5 м/с. Найдите его кинетическую энергию.',
      steps: ['Eк = m · v² / 2 = 4 · 25 / 2 = 50 Дж'],
      answer: '50 Дж'
    }
  },

  /* ===================== 8. ПРОСТЫЕ МЕХАНИЗМЫ И КПД ===================== */
  {
    id: 'force-moment',
    category: 'mechanisms',
    difficulty: 3,
    title: 'Момент силы',
    shortName: 'Момент силы',
    latex: 'M = F \\cdot l',
    plain: 'M = F · l',
    summary: 'Характеризует «вращательную способность» силы вокруг оси.',
    explanation: 'Почему дверную ручку ставят подальше от петель? Чтобы плечо силы l было больше! Тогда дверь легко открыть даже слабым нажатием. Плечо l — это кратчайшее расстояние (перпендикуляр) от точки опоры до линии действия силы.',
    aliases: ['момент силы', 'плечо силы', 'рычаг', 'вращение', 'M=Fl', 'ньютон на метр'],
    variables: [
      { key: 'M', symbol: 'M', latex: 'M', name: 'Момент силы', unit: 'Н·м', default: 24 },
      { key: 'F', symbol: 'F', latex: 'F', name: 'Сила', unit: 'Н', default: 40 },
      { key: 'l', symbol: 'l', latex: 'l', name: 'Плечо силы', unit: 'м', default: 0.6 }
    ],
    derived: [
      { target: 'M', label: 'Момент силы', latex: 'M = F \\cdot l', plain: 'M = F · l', compute: (v) => v.F * v.l, formulaText: (v) => `${v.F} · ${v.l}` },
      { target: 'F', label: 'Сила', latex: 'F = \\frac{M}{l}', plain: 'F = M / l', compute: (v) => v.M / v.l, formulaText: (v) => `${v.M} / ${v.l}` },
      { target: 'l', label: 'Плечо', latex: 'l = \\frac{M}{F}', plain: 'l = M / F', compute: (v) => v.M / v.F, formulaText: (v) => `${v.M} / ${v.F}` }
    ],
    example: {
      given: 'На гаечный ключ длиной 0,3 м давят силой 50 Н. Найдите момент силы.',
      steps: ['M = F · l = 50 · 0,3 = 15 Н·м'],
      answer: '15 Н·м'
    }
  },
  {
    id: 'lever-rule',
    category: 'mechanisms',
    difficulty: 3,
    title: 'Правило равновесия рычага',
    shortName: 'Правило рычага',
    latex: 'F_1 \\cdot l_1 = F_2 \\cdot l_2 \\iff \\frac{F_1}{F_2} = \\frac{l_2}{l_1}',
    plain: 'F₁ · l₁ = F₂ · l₂',
    summary: 'Рычаг в равновесии, когда момент по часовой стрелке равен моменту против часовой.',
    explanation: '«Дайте мне точку опоры, и я переверну Землю!» — так говорил Архимед о рычаге. Если у тебя длинное плечо, ты легко уравновесишь огромный камень на коротком плече. Во сколько раз длиннее плечо — во столько раз меньше нужна сила!',
    aliases: ['рычаг', 'правило рычага', 'равновесие', 'плечо', 'качели', 'архимед', 'F1l1=F2l2'],
    variables: [
      { key: 'F1', symbol: 'F₁', latex: 'F_1', name: 'Первая сила', unit: 'Н', default: 20 },
      { key: 'l1', symbol: 'l₁', latex: 'l_1', name: 'Первое плечо', unit: 'м', default: 0.6 },
      { key: 'F2', symbol: 'F₂', latex: 'F_2', name: 'Вторая сила', unit: 'Н', default: 60 },
      { key: 'l2', symbol: 'l₂', latex: 'l_2', name: 'Второе плечо', unit: 'м', default: 0.2 }
    ],
    derived: [
      { target: 'F1', label: 'Сила F₁', latex: 'F_1 = \\frac{F_2 \\cdot l_2}{l_1}', plain: 'F₁ = F₂ · l₂ / l₁', compute: (v) => (v.F2 * v.l2) / v.l1, formulaText: (v) => `(${v.F2} · ${v.l2}) / ${v.l1}` },
      { target: 'l1', label: 'Плечо l₁', latex: 'l_1 = \\frac{F_2 \\cdot l_2}{F_1}', plain: 'l₁ = F₂ · l₂ / F₁', compute: (v) => (v.F2 * v.l2) / v.F1, formulaText: (v) => `(${v.F2} · ${v.l2}) / ${v.F1}` }
    ],
    example: {
      given: 'На коротком плече 20 см висит груз 60 Н. Какую силу нужно приложить к длинному плечу 60 см?',
      steps: ['F₁ · l₁ = F₂ · l₂ → F₁ · 0,6 = 60 · 0,2', 'F₁ = 12 / 0,6 = 20 Н (выигрыш в 3 раза!)'],
      answer: '20 Н'
    }
  },
  {
    id: 'golden-rule',
    category: 'mechanisms',
    difficulty: 3,
    title: 'Блоки и «золотое правило» механики',
    shortName: 'Золотое правило',
    latex: 'F_1 \\cdot s_1 = F_2 \\cdot s_2',
    plain: 'F₁ · s₁ = F₂ · s₂',
    summary: 'Ни один простой механизм не даёт выигрыша в работе: выигрываешь в силе — проигрываешь в расстоянии!',
    explanation: 'Неподвижный блок выигрыша в силе не даёт (только меняет направление тяги — удобно поднимать ведро). Подвижный блок даёт выигрыш в силе в 2 раза, но верёвки придётся вытянуть в 2 раза длиннее! В этом и суть «золотого правила».',
    aliases: ['золотое правило механики', 'подвижный блок', 'неподвижный блок', 'блок', 'выигрыш в силе', 'проигрыш в расстоянии'],
    variables: [
      { key: 'F1', symbol: 'F₁', latex: 'F_1', name: 'Прикладываемая сила', unit: 'Н', default: 50 },
      { key: 's1', symbol: 's₁', latex: 's_1', name: 'Длина вытянутой верёвки', unit: 'м', default: 4 },
      { key: 'F2', symbol: 'F₂', latex: 'F_2', name: 'Вес груза', unit: 'Н', default: 100 },
      { key: 's2', symbol: 's₂', latex: 's_2', name: 'Высота подъёма груза', unit: 'м', default: 2 }
    ],
    derived: [
      { target: 'F1', label: 'Сила F₁', latex: 'F_1 = \\frac{F_2 \\cdot s_2}{s_1}', plain: 'F₁ = F₂ · s₂ / s₁', compute: (v) => (v.F2 * v.s2) / v.s1, formulaText: (v) => `(${v.F2} · ${v.s2}) / ${v.s1}` },
      { target: 's1', label: 'Путь s₁', latex: 's_1 = \\frac{F_2 \\cdot s_2}{F_1}', plain: 's₁ = F₂ · s₂ / F₁', compute: (v) => (v.F2 * v.s2) / v.F1, formulaText: (v) => `(${v.F2} · ${v.s2}) / ${v.F1}` }
    ],
    example: {
      given: 'Груз весом 200 Н поднимают подвижным блоком на высоту 3 м (без трения). Какая сила нужна и сколько верёвки вытянут?',
      steps: ['Подвижный блок даёт выигрыш в 2 раза: F = 200 / 2 = 100 Н', 'Но верёвки вытянут в 2 раза больше: s = 3 · 2 = 6 м'],
      answer: '100 Н и 6 м'
    }
  },
  {
    id: 'inclined-plane',
    category: 'mechanisms',
    difficulty: 3,
    title: 'Наклонная плоскость',
    shortName: 'Наклонная плоскость',
    latex: 'F \\cdot l = m g \\cdot h \\implies \\frac{m g}{F} = \\frac{l}{h}',
    plain: 'F = m · g · (h / l)',
    summary: 'Позволяет вкатить тяжёлый груз на высоту h с меньшей силой, пройдя более длинный путь l.',
    explanation: 'Пандус для колясок или дорога-серпантин в горах — это наклонная плоскость. Чем длиннее спуск l по сравнению с высотой h, тем легче подниматься!',
    aliases: ['наклонная плоскость', 'пандус', 'серпантин', 'высота', 'длина склона', 'Fl=mgh'],
    variables: [
      { key: 'F', symbol: 'F', latex: 'F', name: 'Сила вдоль плоскости (без трения)', unit: 'Н', default: 25 },
      { key: 'm', symbol: 'm', latex: 'm', name: 'Масса груза', unit: 'кг', default: 10 },
      { key: 'g', symbol: 'g', latex: 'g', name: 'Коэффициент g', unit: 'Н/кг', default: 10 },
      { key: 'h', symbol: 'h', latex: 'h', name: 'Высота', unit: 'м', default: 1 },
      { key: 'l', symbol: 'l', latex: 'l', name: 'Длина наклонной плоскости', unit: 'м', default: 4 }
    ],
    derived: [
      { target: 'F', label: 'Сила F', latex: 'F = \\frac{m g h}{l}', plain: 'F = m · g · h / l', compute: (v) => (v.m * v.g * v.h) / v.l, formulaText: (v) => `(${v.m} · ${v.g} · ${v.h}) / ${v.l}` },
      { target: 'l', label: 'Длина l', latex: 'l = \\frac{m g h}{F}', plain: 'l = m · g · h / F', compute: (v) => (v.m * v.g * v.h) / v.F, formulaText: (v) => `(${v.m} · ${v.g} · ${v.h}) / ${v.F}` }
    ],
    example: {
      given: 'Ящик массой 20 кг вкатывают по доске длиной 4 м на высоту 1 м (без трения). Какая сила нужна?',
      steps: ['F = (20 · 10 · 1) / 4 = 200 / 4 = 50 Н'],
      answer: '50 Н'
    }
  },
  {
    id: 'efficiency-percent',
    category: 'mechanisms',
    difficulty: 4,
    title: 'Коэффициент полезного действия (КПД)',
    shortName: 'КПД (%)',
    latex: '\\eta = \\frac{A_{\\text{п}}}{A_{\\text{з}}} \\cdot 100\\%',
    plain: 'η = (Aп / Aз) · 100%',
    summary: 'Показывает, какая доля затраченной работы пошла на реальную пользу.',
    explanation: 'Из-за трения и веса самих рычагов/блоков полезная работа Aп ВСЕГДА меньше затраченной Aз. Поэтому КПД η («эта») всегда меньше 100%! Если механизм «обещает» КПД 120% — это вечный двигатель, в природе такое невозможно.',
    aliases: ['кпд', 'эта', 'η', 'коэффициент полезного действия', 'полезная работа', 'затраченная работа', 'проценты'],
    variables: [
      { key: 'eta', symbol: 'η', latex: '\\eta', name: 'КПД', unit: '%', default: 80 },
      { key: 'Ap', symbol: 'Aп', latex: 'A_{\\text{п}}', name: 'Полезная работа', unit: 'Дж', default: 800 },
      { key: 'Az', symbol: 'Aз', latex: 'A_{\\text{з}}', name: 'Затраченная работа', unit: 'Дж', default: 1000 }
    ],
    derived: [
      { target: 'eta', label: 'КПД (%)', latex: '\\eta = \\frac{A_{\\text{п}}}{A_{\\text{з}}} \\cdot 100\\%', plain: 'η = (Aп / Aз) · 100%', compute: (v) => (v.Ap / v.Az) * 100, formulaText: (v) => `(${v.Ap} / ${v.Az}) · 100%` },
      { target: 'Ap', label: 'Полезная работа', latex: 'A_{\\text{п}} = \\frac{\\eta \\cdot A_{\\text{з}}}{100\\%}', plain: 'Aп = η · Aз / 100', compute: (v) => (v.eta * v.Az) / 100, formulaText: (v) => `${v.eta} · ${v.Az} / 100` },
      { target: 'Az', label: 'Затраченная работа', latex: 'A_{\\text{з}} = \\frac{A_{\\text{п}} \\cdot 100\\%}{\\eta}', plain: 'Aз = Aп · 100 / η', compute: (v) => (v.Ap * 100) / v.eta, formulaText: (v) => `${v.Ap} · 100 / ${v.eta}` }
    ],
    example: {
      given: 'Полезная работа по подъёму груза 600 Дж, а затратили 800 Дж. Найдите КПД механизма.',
      steps: ['η = (Aп / Aз) · 100% = (600 / 800) · 100% = 75%'],
      answer: '75%'
    }
  },
  {
    id: 'efficiency-ratio',
    category: 'mechanisms',
    difficulty: 3,
    title: 'КПД в долях',
    shortName: 'КПД (доля)',
    latex: '\\eta = \\frac{A_{\\text{п}}}{A_{\\text{з}}}',
    plain: 'η = Aп / Aз',
    summary: 'То же самое, но в виде числа от 0 до 1 (например, 0,75 вместо 75%).',
    explanation: 'Удобная запись для быстрых расчётов: чтобы перевести долю в проценты, просто умножь на 100%.',
    aliases: ['кпд в долях', 'доля', 'η=Aп/Aз'],
    variables: [
      { key: 'eta', symbol: 'η', latex: '\\eta', name: 'КПД (в долях)', unit: 'от 0 до 1', default: 0.75 },
      { key: 'Ap', symbol: 'Aп', latex: 'A_{\\text{п}}', name: 'Полезная работа', unit: 'Дж', default: 600 },
      { key: 'Az', symbol: 'Aз', latex: 'A_{\\text{з}}', name: 'Затраченная работа', unit: 'Дж', default: 800 }
    ],
    derived: [
      { target: 'eta', label: 'КПД (доля)', latex: '\\eta = \\frac{A_{\\text{п}}}{A_{\\text{з}}}', plain: 'η = Aп / Aз', compute: (v) => v.Ap / v.Az, formulaText: (v) => `${v.Ap} / ${v.Az}` },
      { target: 'Ap', label: 'Полезная работа', latex: 'A_{\\text{п}} = \\eta \\cdot A_{\\text{з}}', plain: 'Aп = η · Aз', compute: (v) => v.eta * v.Az, formulaText: (v) => `${v.eta} · ${v.Az}` }
    ],
    example: {
      given: 'КПД двигателя равен 0,4. Какую полезную работу он совершит, если затрачено 500 Дж?',
      steps: ['Aп = η · Aз = 0,4 · 500 = 200 Дж'],
      answer: '200 Дж'
    }
  }
];
