/**
 * 13 категорий продукции для каталожной сетки на главной.
 *
 * Источники фото (все — материалы заводов-поставщиков, переданные заказчиком):
 *  - gd-*  — лифлеты и каталоги поставщиков: Jiangsu GD-Abrasives (круги),
 *            REZZ / Zhengzhou Ruizuan (алмаз и CBN), Veiyee / LaiZhou Weiyi
 *            (лаборатория), каталог дисковых пил
 *  - bd-*  — Lion King / Buddies Abrasives (buddiesabrasives.com)
 *
 * Если у категории не задан `cover`, карточка и поп-ап рисуют типографскую
 * заглушку — намеренно, чтобы не подставлять неподходящий чужой товар.
 * Сейчас без фото осталась только «Кремниевая суспензия».
 */

export interface GalleryImage {
  src: string;
  caption: string;
}

export interface CatalogCategory {
  slug: string;
  num: string;
  title: string;
  desc: string;
  /** Диапазон размеров — короткая строка для угла карточки. */
  range: string;
  /** Обложка карточки. Если не задана — рисуется заглушка. */
  cover?: string;
  fillCover?: boolean;
  /** Чей это товар — подпись в поп-апе. */
  brand: string;
  /** Тезисы для поп-апа. */
  bullets: string[];
  /** Ориентировочный срок поставки, если он подтверждён для категории. */
  deliveryNote?: string;
  gallery: GalleryImage[];
}

const C = '/images/catalog/';

export const catalogCategories: CatalogCategory[] = [
  {
    slug: 'grinding-wheels',
    num: '01',
    title: 'Шлифовальные круги',
    desc: 'Валки, пружины, зубошлифование, бесцентровое, внутреннее и круглое шлифование',
    range: 'D3–1400 мм',
    cover: C + 'ya-wheels-studio.jpg',
    brand: 'Jiangsu GD-Abrasives',
    bullets: [
      'До 100% керамического зерна последних поколений NQN и Vortex',
      'Высокопористые структуры; бакелитовая и керамическая связки',
      'Ведущие круги на вулканитовой связке',
      'Подбор спецификации под станок, материал и требуемую Ra',
      'Шлифовальные круги большого диаметра — до 1400 мм',
    ],
    deliveryNote: 'Поставка за 6–12 недель в зависимости от типа связки.',
    gallery: [
      { src: C + 'ya-wheels-studio.jpg', caption: 'Шлифовальные круги GD-Abrasives' },
      { src: C + 'ya-wheels-blue.jpg', caption: 'Круги на керамической связке' },
      { src: C + 'ya-wheels-blue-2.jpg', caption: 'Круги разных диаметров и спецификаций' },
      { src: C + 'ya-wheels-color.jpg', caption: 'Круги и шлифовальные головки' },
      { src: C + 'ya-spread.jpg', caption: 'Ассортимент кругов' },
      { src: C + 'ya-spring-1.jpg', caption: 'Круг с перфорацией для шлифовки торцев пружин' },
      { src: C + 'gd-gear-wheels.jpg', caption: 'Круги для профильного шлифования зубчатых колёс' },
      { src: C + 'gd-grain-macro.jpg', caption: 'Керамическое зерно NQN под увеличением' },
      { src: C + 'ya-qc-1.jpg', caption: 'Контроль геометрии круга при приёмке' },
      { src: C + 'ya-shop-1.jpg', caption: 'Готовая продукция на производстве' },
      { src: C + 'ya-showroom.jpg', caption: 'Экспозиция продукции' },
    ],
  },
  {
    slug: 'cutoff-large',
    num: '02',
    title: 'Отрезные круги большого диаметра',
    desc: 'Армированные круги для металлургии — MDCO и LDCO',
    range: 'D500–2000 мм',
    cover: C + 'ya-ldco-1600-cover.webp',
    brand: 'Jiangsu GD-Abrasives',
    bullets: [
      'Армированные круги MDCO и LDCO для металлургии',
      'Типовые диаметры: 500, 600, 700, 800, 1000, 1200, 1250, 1500 и 1600 мм',
      'Подбор под температуру реза, сечение детали, мощность и кинематику станка',
      'Чистый рез без заусенцев на высокой скорости резания',
    ],
    deliveryNote: 'Поставка за 6–8 недель.',
    gallery: [
      { src: C + 'ya-ldco-1600.jpg', caption: 'LDCO 1600×15×230, 5NZ20SBF-COLD, 100 м/с' },
      { src: C + 'ya-ldco-1270.jpg', caption: 'LDCO 1270×13,5×127, 100 м/с' },
      { src: C + 'ya-ldco-1200.jpg', caption: 'LDCO 1200 мм' },
      { src: C + 'ya-ldco-crate.jpg', caption: 'Отгрузка кругов LDCO в деревянной обрешётке' },
      { src: '/images/cut-pendulum.jpg', caption: 'Схема: маятниковая отрезка' },
      { src: '/images/cut-throughfeed.jpg', caption: 'Схема: резка на проход' },
      { src: '/images/cut-rotation.jpg', caption: 'Схема: резка с вращением детали' },
      { src: '/images/cut-oscillation.jpg', caption: 'Схема: резка с горизонтальной осцилляцией' },
    ],
  },
  {
    slug: 'diamond-cbn',
    num: '03',
    title: 'Алмазный и эльборовый инструмент',
    desc: 'Производство и заточка осевого режущего инструмента',
    range: 'по запросу',
    cover: C + 'ya-cbn-2.jpg',
    fillCover: true,
    brand: 'GD-Abrasives',
    bullets: [
      'Алмазные и эльборовые круги для производства и заточки осевого инструмента, заточки червячных фрез, наружного шлифования WC и HSS, внутреннего шлифования',
      'Связки: органическая (смоляная), гибридная, керамическая (vitrified), металлическая и гальваническая',
      'Широкий диапазон цен и возможностей по геометрии кругов',
      'Подбор концентрации и зернистости под операцию и материал',
    ],
    gallery: [
      { src: C + 'ya-cbn-1.jpg', caption: 'Эльборовый (CBN) круг' },
      { src: C + 'ya-cbn-2.jpg', caption: 'Эльборовый круг, обратная сторона' },
      { src: C + 'ya-cbn-3.jpg', caption: 'CBN круг в оснастке' },
      { src: C + 'gd-cbn-wheels.jpg', caption: 'Круги на керамической связке (vitrified bond)' },
      { src: C + 'gd-gear-wheels.jpg', caption: 'Круги для профильного шлифования' },
    ],
  },
  {
    slug: 'diamond-rolls',
    num: '04',
    title: 'Алмазные ролики и карандаши',
    desc: 'Правка профиля шлифовальных кругов',
    range: 'по запросу',
    cover: C + 'dressing-roller-sample-cover.webp',
    brand: 'GD-Abrasives / REZZ / HALNN / Dr.Kaiser / Asahi',
    bullets: [
      'Однокристальные и многокристальные алмазные карандаши, включая гребёнки',
      'Профильные правящие карандаши с заданными углами и радиусами',
      'Полнопрофильные ролики и ролики для CNC-правки',
    ],
    gallery: [
      { src: C + 'gd-dressers.jpg', caption: 'Правящий алмазный инструмент' },
      { src: C + 'dressing-roller-sample.jpg', caption: 'Образец алмазного правящего ролика' },
      { src: C + 'dressing-rollers-for-bearings.jpg', caption: 'Алмазные ролики для обработки колец подшипников' },
    ],
  },
  {
    slug: 'discs-125-400',
    num: '05',
    title: 'Круги 125–400 мм',
    desc: 'Отрезные и зачистные круги для УШМ и стационарных станков, лепестковые и фибровые круги',
    range: '125–400 мм',
    cover: C + 'bd-cutting-disc-cover.webp',
    brand: 'Buddies Abrasives',
    bullets: [
      'Отрезные, зачистные, лепестковые, фибровые и комбинированные круги',
      'Керамическое зерно, цирконий, корунд — под сталь, нержавейку, цветной металл',
      'Ультратонкие круги от 1,0 мм для чистого реза без прижогов',
      'Испытания отрезных D300–400 мм и зачистных D125–230 мм в России',
      'Производитель также выпускает круги для мировых брендов',
    ],
    gallery: [
      { src: C + 'bd-cutting-disc.jpg', caption: 'Отрезной круг 125×1,0 по стали' },
      { src: C + 'bd-grinding-disc.jpg', caption: 'Зачистной круг 180×6,0 по нержавейке' },
      { src: C + 'ya-discs-color.jpg', caption: 'Отрезные и зачистные круги' },
      { src: C + 'ya-discs-color-2.jpg', caption: 'Ассортимент отрезных и зачистных кругов' },
      { src: C + 'bd-ceramic-disc.jpg', caption: 'Круг на керамическом зерне' },
      { src: C + 'bd-discs-stack.jpg', caption: 'Зачистные круги в упаковке' },
      { src: C + 'bd-mesh-disc.jpg', caption: 'Круги на сетчатой основе' },
    ],
  },
  {
    slug: 'non-woven',
    num: '06',
    title: 'Нетканые абразивы',
    desc: 'Нейлоновое волокно для финишной доводки, лепестковые круги',
    range: 'по запросу',
    cover: C + 'bd-nonwoven-strip-cover.webp',
    brand: 'Lion King / Buddies Abrasives',
    bullets: [
      'Зачистные круги из нейлонового волокна — снятие окалины, ржавчины, краски',
      'Лепестковые круги: корунд, цирконий, керамика',
      'Фибровые круги и поролоновые шлифблоки',
      'Финишная доводка без изменения геометрии детали',
    ],
    gallery: [
      { src: C + 'bd-nonwoven-strip.jpg', caption: 'Нетканые зачистные круги' },
      { src: C + 'bd-flap-disc.jpg', caption: 'Лепестковый круг, корунд' },
      { src: C + 'bd-flap-disc-2.jpg', caption: 'Лепестковый круг, цирконий' },
      { src: C + 'bd-flap-wheel.jpg', caption: 'Лепестковый круг на оправке' },
      { src: C + 'bd-fiber-disc.jpg', caption: 'Фибровые круги, корунд' },
      { src: C + 'bd-fiber-disc-2.jpg', caption: 'Фибровые круги, цирконий' },
      { src: C + 'bd-sponge-pads.jpg', caption: 'Поролоновые шлифблоки' },
    ],
  },
  {
    slug: 'belts-paper',
    num: '07',
    title: 'Шлифленты и шкурка',
    desc: 'Ленты шлифовальные, шкурка в рулонах и листах',
    range: 'по запросу',
    cover: C + 'ya-rolls-paper.jpg',
    fillCover: true,
    brand: 'Lion King / Buddies Abrasives',
    bullets: [
      'Ленты бесконечные: керамика, цирконий, корунд, карбид кремния',
      'Шкурка в рулонах, листах и на липучке',
      'Под литьё, нержавейку, ножевое производство, аэрокосмос',
      'Размеры лент — под ваш станок',
    ],
    gallery: [
      { src: C + 'ya-rolls-paper.jpg', caption: 'Шкурка в рулонах' },
      { src: C + 'ya-rolls-3.jpg', caption: 'Рулоны шлифовальной шкурки разной зернистости' },
      { src: C + 'ya-belts-1.jpg', caption: 'Шлифовальные ленты' },
      { src: C + 'ya-belts-2.jpg', caption: 'Ленты бесконечные, склейка' },
      { src: C + 'ya-belts-3.jpg', caption: 'Ленты с керамическим зерном' },
      { src: C + 'bd-belt-ceramic.jpg', caption: 'Керамическая шлифлента' },
      { src: C + 'bd-belt-ao.jpg', caption: 'Корундовая шлифлента' },
      { src: C + 'bd-belt-scene.jpg', caption: 'Ленточное шлифование в работе' },
      { src: C + 'bd-cloth-roll.jpg', caption: 'Шлифшкурка на тканевой основе, рулон' },
      { src: C + 'bd-paper-roll.jpg', caption: 'Шкурка в рулоне, белый корунд' },
      { src: C + 'bd-sandpaper.jpg', caption: 'Водостойкая шкурка, карбид кремния' },
      { src: C + 'bd-velcro-disc.jpg', caption: 'Круги на липучке' },
      { src: C + 'bd-adhesive-roll.jpg', caption: 'Самоклеящийся рулон' },
    ],
  },
  {
    slug: 'lab',
    num: '08',
    title: 'Лабораторное оборудование и расходники',
    desc: 'Расходники и оборудование для металлургических лабораторий',
    range: 'по запросу',
    cover: C + 'ya-lab-set-cover.webp',
    brand: 'Veiyee (LaiZhou Weiyi)',
    bullets: [
      'Отрезные неармированные круги для металлографической резки',
      'Шлифовальные и полировальные диски, диски из шкурки',
      'Суспензии, смолы и расходники для запрессовки образцов',
      'Станки для резки, шлифовки-полировки и запрессовки образцов',
    ],
    gallery: [
      { src: C + 'ya-lab-set.jpg', caption: 'Расходники для металлографической лаборатории' },
      { src: C + 'gd-lab-machine.jpg', caption: 'Металлографический отрезной станок Weiyi' },
      { src: C + 'gd-lab-consum.jpg', caption: 'Расходники для запрессовки образцов' },
    ],
  },
  {
    slug: 'milling-cutters',
    num: '09',
    title: 'Дисковые фрезы',
    desc: 'Твердосплавные дисковые фрезы по металлу',
    range: '20–300 мм',
    cover: C + 'ya-cutter-1-cover.webp',
    brand: 'Партнёрские производства',
    bullets: [
      'Твердосплавные дисковые фрезы 20–300 мм',
      'Под отрезные и пазовые операции',
      'Геометрия зуба — под материал заготовки',
      'Переточка и обслуживание инструмента',
    ],
    gallery: [
      { src: C + 'ya-cutter-1.jpg', caption: 'Дисковая фреза по металлу' },
      { src: C + 'ya-cutter-2.jpg', caption: 'Дисковая фреза, вид сверху' },
      { src: C + 'ya-cutter-3.jpg', caption: 'Дисковая фреза с твердосплавными зубьями' },
      { src: C + 'ya-cutter-4.jpg', caption: 'Фреза со сменными пластинами' },
    ],
  },
  {
    slug: 'circular-saws',
    num: '10',
    title: 'Циркулярные пилы',
    desc: 'HSS, CERMET и твердосплав по металлу',
    range: '100–2000 мм',
    cover: C + 'bd-saw-alu-cover.webp',
    brand: 'Партнёрские производства',
    bullets: [
      'Пилы HSS, CERMET и с твердосплавными напайками',
      'Диаметры 100–2000 мм: холодная резка, сухая резка, фрикционные и сегментные пилы',
      'По чёрным и цветным металлам',
      'Переточка и обслуживание',
    ],
    gallery: [
      { src: C + 'ya-saw-1.jpg', caption: 'Циркулярная пила по металлу' },
      { src: C + 'ya-saw-2.jpg', caption: 'Пильный диск с твердосплавными напайками' },
      { src: C + 'ya-saw-3.jpg', caption: 'Пила 300 мм, 45 зубьев' },
      { src: C + 'gd-saw-hss.jpg', caption: 'Циркулярные пилы HSS по металлу' },
      { src: C + 'bd-saw-alu.jpg', caption: 'Диск по цветному металлу' },
    ],
  },
  {
    slug: 'mill-rolls',
    num: '11',
    title: 'Прокатные валки',
    desc: 'Кованые валки Cr2–Cr5, поставка напрямую с завода',
    range: 'до 1500 мм',
    cover: '/images/roll-photo-2.jpg',
    fillCover: true,
    brand: 'Changzhou COMPS Metallurgical Equipment',
    bullets: [
      'Кованые рабочие и опорные валки, хром 2–5%',
      'Диаметр 20–1500 мм, вес до 50 тонн',
      'Полный цикл: ковка → закалка и отпуск → глубокая заморозка → механообработка → контроль',
      'Завод основан в 2017 году, инвестиции 16 млн юаней',
    ],
    gallery: [
      { src: C + 'ya-roll-steel-1.jpg', caption: 'Кованый прокатный валок после шлифовки' },
      { src: C + 'ya-roll-steel-2.jpg', caption: 'Валки на участке механообработки' },
      { src: C + 'ya-roll-steel-3.jpg', caption: 'Валки в цехе' },
      { src: '/images/roll-photo-2.jpg', caption: 'Кованый прокатный валок' },
      { src: C + 'ya-rg-wheel.jpg', caption: 'Круг для шлифовки прокатных валков' },
      { src: C + 'ya-rg-wheel-2.jpg', caption: 'Круг для шлифовки валков, крупно' },
      { src: C + 'gd-roll-grinding.jpg', caption: 'Вальцешлифовальный участок' },
    ],
  },
  {
    slug: 'silica-suspension',
    num: '12',
    title: 'Кремниевая суспензия',
    desc: 'На водной основе, для литейных форм',
    range: 'для литья',
    brand: 'Партнёрские производства',
    bullets: [
      'Кремнезоль на водной основе для точного литья',
      'Связующее для керамических оболочковых форм',
      'Поставка в таре под объём производства',
    ],
    gallery: [],
  },
  {
    slug: 'casting-machines',
    num: '13',
    title: 'Станки для обработки литья',
    desc: 'Отрезные, шлифовальные и зачистные станки для литейного производства',
    range: 'по запросу',
    cover: C + 'bd-machine-rotary-cover.webp',
    brand: 'Lion King / Buddies Abrasives',
    bullets: [
      'Отрезные станки для удаления литников и прибылей',
      'Роторные и полузакрытые модели, в т.ч. ZDB-400',
      'Под конвейерное литейное производство',
      'Подбор круга к станку — в одном комплекте',
    ],
    gallery: [
      { src: C + 'bd-machine-rotary.jpg', caption: 'Роторный отрезной станок для литья' },
      { src: C + 'bd-machine-zdb400.jpg', caption: 'Полузакрытый отрезной станок ZDB-400' },
    ],
  },
];
