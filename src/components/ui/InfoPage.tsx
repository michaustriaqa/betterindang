import { type ReactNode } from 'react';
import Breadcrumbs from './Breadcrumbs';

export interface InfoSection {
  id: string;
  title: string;
  /** Paragraphs and lists, already translated. */
  body: ReactNode;
}

interface InfoPageProps {
  title: string;
  lead: string;
  sections: InfoSection[];
  updated?: string;
}

/** Plain reading page (Cookie Policy): header, contents, sections. */
export default function InfoPage({
  title,
  lead,
  sections,
  updated,
}: InfoPageProps) {
  return (
    <main className="flex-grow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8">
        <Breadcrumbs />
        <header className="mt-6 max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-gray-900">
            {title}
          </h1>
          <p className="mt-3 text-lg leading-8 text-gray-600">{lead}</p>
          {updated && <p className="mt-3 text-sm text-gray-600">{updated}</p>}
        </header>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] items-start">
        <nav
          aria-label={title}
          className="hidden lg:block lg:sticky lg:top-44 rounded-3xl border border-gray-200 bg-white p-3"
        >
          <ol className="space-y-0.5">
            {sections.map(s => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="block rounded-xl px-3 py-2 text-sm leading-snug text-gray-700 hover:bg-primary-50"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="min-w-0 rounded-3xl border border-gray-200 bg-white p-6 sm:p-10">
          <div className="max-w-3xl space-y-10 text-[1.0625rem] leading-8 text-gray-700">
            {sections.map(s => (
              <section key={s.id} id={s.id} className="scroll-mt-44">
                <h2 className="mb-3 text-2xl font-bold tracking-tight text-gray-900">
                  {s.title}
                </h2>
                <div className="space-y-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_a]:font-medium [&_a]:text-primary-700 [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary-900">
                  {s.body}
                </div>
              </section>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
}
