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
    title: 'Круги для шлифовки прокатных валков',
    description: 'Шлифовальные круги для рабочих и опорных валков горячей и холодной прокатки. Таблицы зернистости и Ra. Запросите подбор под материал валка и станок.',
    category: 'grinding-wheels',
    operation: 'grinding_rolls',
    documents: [{ href: WHEEL_LEAFLET, label: 'Лифлет по кругам: шлифовка валков, стр. 3–5 (PDF)' }],
  },
  {
    slug: 'large-cutoff-wheels',
    title: 'Отрезные круги большого диаметра MDCO и LDCO',
    description: 'Армированные отрезные круги MDCO и LDCO диаметром 500–2000 мм для металлургии. Типоразмеры, схемы резки и подбор под станок и заготовку.',
    category: 'cutoff-large',
    operation: 'cutting_discs',
    documents: [{ href: WHEEL_LEAFLET, label: 'Лифлет по кругам: отрезные круги, стр. 6 (PDF)' }],
  },
  {
    slug: 'spring-grinding',
    title: 'Круги для шлифовки торцов пружин',
    description: 'Шлифовальные круги формы 36 для обработки торцов пружин на станках OMD, Schenker и WNJ. Типоразмеры, варианты перфорации и подбор под станок.',
    category: 'grinding-wheels',
    operation: 'grinding_springs',
    documents: [{ href: WHEEL_LEAFLET, label: 'Лифлет по кругам: шлифовка торцов пружин, стр. 7 (PDF)' }],
  },
  {
    slug: 'gear-grinding',
    title: 'Шлифовальные круги для зубошлифования',
    description: 'Профильные и червячные круги для шлифования зубчатых колёс. Таблицы станков, типоразмеров и спецификаций для профильного и обкатного шлифования.',
    category: 'grinding-wheels',
    operation: 'gear_grinding',
    documents: [{ href: WHEEL_LEAFLET, label: 'Лифлет по кругам: зубошлифование, стр. 8 (PDF)' }],
  },
];

export function applicationPath(slug: string) {
  return `/applications/${slug}`;
}
