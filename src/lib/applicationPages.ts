import type { OPERATION_OPTIONS } from './formOptions';

interface ApplicationPage {
  slug: string;
  title: string;
  linkLabel: string;
  sections: { id: string; label: string }[];
  description: string;
  category: string;
  operation: (typeof OPERATION_OPTIONS)[number]['value'];
  documents: { href: string; label: string }[];
}

const WHEEL_LEAFLET = '/Лифлет по кругам GD-Abrasives 2026.pdf';

export const applicationPages: ApplicationPage[] = [
  {
    slug: 'gear-grinding',
    title: 'Зубошлифовальные круги: профильные и червячные',
    linkLabel: 'Зубошлифовальные круги',
    description: 'Профильные круги для зубошлифования на станках Höfler и Kapp и червячные круги для обкатного шлифования. Типоразмеры, спецификации и подбор под станок.',
    sections: [
      { id: 'profile-gear-grinding', label: 'Профильные круги' },
      { id: 'worm-grinding-wheels', label: 'Червячные круги' },
    ],
    category: 'grinding-wheels',
    operation: 'gear_grinding',
    documents: [{ href: WHEEL_LEAFLET, label: 'Лифлет по кругам: зубошлифование, стр. 8 (PDF)' }],
  },
  {
    slug: 'large-cutoff-wheels',
    title: 'Отрезные круги большого диаметра 500–2000 мм',
    linkLabel: 'Отрезные круги большого диаметра',
    description: 'Армированные отрезные круги MDCO и LDCO для металлургии. Таблицы типоразмеров T41 и T42, включая диаметры 1250 и 1600 мм, и подбор под станок.',
    sections: [
      { id: 'cutoff-wheel-sizes', label: 'Типоразмеры T41 и T42' },
      { id: 'cutting-methods', label: 'Схемы резки' },
    ],
    category: 'cutoff-large',
    operation: 'cutting_discs',
    documents: [{ href: WHEEL_LEAFLET, label: 'Лифлет по кругам: отрезные круги, стр. 6 (PDF)' }],
  },
  {
    slug: 'roll-grinding',
    title: 'Шлифовальные круги для прокатных валков',
    linkLabel: 'Круги для прокатных валков',
    description: 'Круги для шлифовки рабочих и опорных валков горячей и холодной прокатки. Таблицы зернистости и шероховатости Ra, подбор под материал валка и станок.',
    sections: [
      { id: 'hot-rolling-wheels', label: 'Рабочие валки горячей прокатки' },
      { id: 'cold-rolling-wheels', label: 'Рабочие валки холодной прокатки' },
      { id: 'backup-roll-wheels', label: 'Опорные валки' },
    ],
    category: 'grinding-wheels',
    operation: 'grinding_rolls',
    documents: [{ href: WHEEL_LEAFLET, label: 'Лифлет по кругам: шлифовка валков, стр. 3–5 (PDF)' }],
  },
  {
    slug: 'spring-grinding',
    title: 'Шлифовальные круги для торцов пружин',
    linkLabel: 'Круги для торцов пружин',
    description: 'Круги формы 36 для шлифовки торцов пружин на станках OMD, Schenker и WNJ. Типовые размеры, варианты перфорации и подбор спецификации под станок.',
    sections: [
      { id: 'spring-wheel-sizes', label: 'Размеры кругов формы 36' },
      { id: 'spring-wheel-selection', label: 'Что указать для подбора' },
    ],
    category: 'grinding-wheels',
    operation: 'grinding_springs',
    documents: [{ href: WHEEL_LEAFLET, label: 'Лифлет по кругам: шлифовка торцов пружин, стр. 7 (PDF)' }],
  },
];

export function applicationPath(slug: string) {
  return `/applications/${slug}`;
}
