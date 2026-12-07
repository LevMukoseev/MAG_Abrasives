import type { OPERATION_OPTIONS } from './formOptions';

interface ApplicationPage {
  slug: string;
  title: string;
  description: string;
  category: string;
  operation: (typeof OPERATION_OPTIONS)[number]['value'];
  documents: { href: string; label: string }[];
}

const WHEEL_LEAFLET = '/Лифлет по кругам GD-Abrasives 2026.pdf';

export const applicationPages: ApplicationPage[] = [
  {
    slug: 'roll-grinding',
    title: 'Шлифовка прокатных валков',
    description: 'Подбор шлифовальных кругов для рабочих и опорных валков горячей и холодной прокатки. Таблицы зернистости, шероховатости Ra и спецификаций.',
    category: 'grinding-wheels',
    operation: 'grinding_rolls',
    documents: [{ href: WHEEL_LEAFLET, label: 'Лифлет по кругам: шлифовка валков, стр. 3–5 (PDF)' }],
  },
  {
    slug: 'large-cutoff-wheels',
    title: 'Отрезные круги большого диаметра',
    description: 'Армированные отрезные круги MDCO и LDCO для металлургии. Таблицы размеров и схемы отрезки для выбора под станок и заготовку.',
    category: 'cutoff-large',
    operation: 'cutting_discs',
    documents: [{ href: WHEEL_LEAFLET, label: 'Лифлет по кругам: отрезные круги, стр. 6 (PDF)' }],
  },
  {
    slug: 'spring-grinding',
    title: 'Шлифовка торцов пружин',
    description: 'Шлифовальные круги для торцов пружин. Таблица типоразмеров и спецификаций для подбора под станок.',
    category: 'grinding-wheels',
    operation: 'grinding_springs',
    documents: [{ href: WHEEL_LEAFLET, label: 'Лифлет по кругам: шлифовка торцов пружин, стр. 7 (PDF)' }],
  },
  {
    slug: 'gear-grinding',
    title: 'Зубошлифование',
    description: 'Круги для профильного и обкатного шлифования зубчатых колёс. Таблицы оборудования, типоразмеров и спецификаций.',
    category: 'grinding-wheels',
    operation: 'gear_grinding',
    documents: [{ href: WHEEL_LEAFLET, label: 'Лифлет по кругам: зубошлифование, стр. 8 (PDF)' }],
  },
];

export function applicationPath(slug: string) {
  return `/applications/${slug}`;
}
