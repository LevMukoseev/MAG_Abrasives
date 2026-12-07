import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AbrasiveForm from '@/components/AbrasiveForm';
import { InquiryProvider } from '@/components/InquiryContext';
import { applicationPages, applicationPath } from '@/lib/applicationPages';
import { SITE_URL, indexingMetadata } from '@/lib/siteMetadata';
import { tabContent } from '@/lib/tabContent';

type ApplicationPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return applicationPages.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

function getApplication(slug: string) {
  const entry = applicationPages.find((page) => page.slug === slug);
  const detail = tabContent.find((page) => page.slug === slug);

  if (!entry || !detail) notFound();

  return { entry, detail };
}

export async function generateMetadata({ params }: ApplicationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { entry } = getApplication(slug);
  const url = new URL(applicationPath(entry.slug), SITE_URL).toString();
  const socialTitle = `${entry.title} | GD-Abrasives`;

  return {
    title: entry.title,
    description: entry.description,
    alternates: { canonical: applicationPath(entry.slug) },
    openGraph: {
      type: 'website',
      locale: 'ru_RU',
      siteName: 'GD-Abrasives',
      url,
      title: socialTitle,
      description: entry.description,
      images: [
        {
          url: '/images/og-cover.jpg',
          width: 1200,
          height: 630,
          alt: 'GD-Abrasives — шлифовальные круги',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: entry.description,
      images: ['/images/og-cover.jpg'],
    },
    robots: indexingMetadata,
  };
}

export default async function ApplicationPage({ params }: ApplicationPageProps) {
  const { slug } = await params;
  const { entry, detail } = getApplication(slug);

  return (
    <InquiryProvider key={entry.slug} initialCategory={entry.category}>
      <main className="min-h-screen bg-paper text-ink">
        <section className="bg-ink pb-8 pt-24 text-white sm:pb-12 lg:pt-32">
          <div className="container mx-auto px-4">
            <nav aria-label="Навигация по разделам" className="mb-6 flex flex-wrap gap-x-3 gap-y-1 text-sm text-white/70">
              <Link className="underline-offset-4 hover:text-white hover:underline" href="/#applications">
                Все операции
              </Link>
              <span aria-hidden="true">/</span>
              <Link className="underline-offset-4 hover:text-white hover:underline" href="/#catalog">
                Каталог
              </Link>
            </nav>
            <h1 className="mt-3 max-w-4xl text-balance text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
              {entry.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/75 sm:text-lg">
              {entry.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#form" className="btn-primary">Подобрать круг</a>
              <a href="#application-documents" className="btn-secondary">Документы</a>
            </div>
            <nav aria-label="Спецификации на странице" className="mt-5">
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {entry.sections.map(({ id, label }) => (
                  <li key={id}>
                    <a href={`#${id}`} className="inline-flex min-h-11 items-center text-sm font-bold text-white/90 underline underline-offset-4 hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        <section className="py-8 sm:py-12">
          <div className="container mx-auto px-4">
            <article className="mx-auto min-w-0 max-w-5xl overflow-hidden rounded-xl2 border border-ink/10 bg-white p-4 shadow-sm sm:p-7 md:p-9">
                <aside id="application-documents" aria-labelledby="application-documents-title" className="mb-6 scroll-mt-24 rounded-xl border border-ink/10 bg-paper-soft p-4 sm:p-6">
                  <h2 id="application-documents-title" className="text-lg font-extrabold text-ink">
                    Документы по операции
                  </h2>
                  <ul className="mt-3 flex flex-col gap-2">
                    {entry.documents.map((document) => (
                      <li key={document.href}>
                        <a
                          className="inline-flex min-h-11 items-center gap-2 font-bold text-accent-dark underline decoration-accent/40 underline-offset-4 hover:text-accent"
                          href={document.href}
                          download
                        >
                          {document.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </aside>
              <h2 className="mb-5 text-2xl font-black">Рекомендации и спецификации</h2>
              <div className="min-w-0">
                {detail.content}
              </div>
              <a href="#form" className="btn-primary mt-8">Запросить спецификацию</a>
            </article>
          </div>
        </section>

        <nav aria-labelledby="other-applications-title" className="border-y border-ink/10 bg-white py-6 sm:py-8">
          <div className="container mx-auto px-4">
            <h2 id="other-applications-title" className="mb-4 text-lg font-extrabold text-ink">
              Круги для других операций
            </h2>
            <ul className="flex flex-wrap gap-2.5 sm:gap-3">
              {applicationPages
                .filter((application) => application.slug !== entry.slug)
                .map((application) => (
                  <li key={application.slug}>
                    <Link
                      href={applicationPath(application.slug)}
                      prefetch={false}
                      className="inline-flex min-h-11 max-w-full items-center rounded-full border border-ink/[0.15] px-4 py-2 text-sm font-bold leading-snug text-accent-dark transition hover:border-accent/50 hover:bg-accent/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-dark"
                    >
                      {application.linkLabel}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </nav>

        <section id="form" className="scroll-mt-24 bg-paper-soft py-12 sm:py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl">
              <div className="mb-7 text-center">
                <p className="section-eyebrow">Заявка на подбор</p>
                <h2 className="mt-2 text-3xl font-black text-ink">Оставить заявку</h2>
                <p className="mt-2 text-sm text-ink/70">{entry.title}</p>
              </div>
              <div className="min-w-0 rounded-xl2 border border-ink/10 bg-white p-4 shadow-xl sm:p-8">
                <AbrasiveForm initialOperation={entry.operation} />
              </div>
            </div>
          </div>
        </section>

        <nav aria-label="Вернуться к разделам сайта" className="border-t border-ink/10 bg-white py-5">
          <div className="container mx-auto flex flex-col gap-3 px-4 sm:flex-row sm:justify-between">
            <Link className="min-h-11 inline-flex items-center font-bold text-accent-dark underline-offset-4 hover:underline" href="/#applications">
              ← Все операции
            </Link>
            <Link className="min-h-11 inline-flex items-center font-bold text-accent-dark underline-offset-4 hover:underline sm:justify-end" href="/#catalog">
              Перейти в каталог →
            </Link>
          </div>
        </nav>
      </main>
    </InquiryProvider>
  );
}
