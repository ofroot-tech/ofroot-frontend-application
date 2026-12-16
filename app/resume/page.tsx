import type { Metadata } from 'next';
import Link from 'next/link';
import resume from './resume.json';

const description = 'Dimitri McDaniel’s résumé, selected projects, and engineering experience at OfRoot Technology.';
const pdfUrl = '/resume/dimitri-mcdaniel-resume.pdf';

export const metadata: Metadata = {
  title: 'Dimitri McDaniel | Résumé',
  description,
  alternates: { canonical: '/resume' },
  robots: { index: false, follow: false },
  openGraph: { title: 'Dimitri McDaniel | Résumé', description, url: '/resume', type: 'profile' },
  twitter: { title: 'Dimitri McDaniel | Résumé', description, card: 'summary' },
};

const label = 'text-xs font-semibold uppercase tracking-[.18em] text-[#574682]';
const section = 'border-t border-[#ded8ea] py-10 sm:py-12';
const heading = 'mb-6 text-2xl font-semibold tracking-tight text-[#211b32] sm:text-3xl';

export default function ResumePage() {
  return (
    <main id="main-content" className="bg-[#f8f6fc] px-5 pb-14 pt-28 text-[#30273e] sm:px-8 sm:pt-36">
      <div className="mx-auto max-w-5xl">
        <header className="pb-10 sm:pb-14">
          <p className={label}>OfRoot Technology / Engineering résumé</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#211b32] sm:text-6xl">{resume.name}</h1>
          <p className="mt-3 text-xl font-medium text-[#574682] sm:text-2xl">{resume.headline}</p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">{resume.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={pdfUrl} download className="rounded-lg bg-[#36275b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4b3975] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#574682]">Download résumé (PDF)</a>
            <a href={resume.linkedin} className="rounded-lg border border-[#a59ab9] bg-white px-5 py-3 text-sm font-semibold text-[#36275b] hover:bg-[#ede7f7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#574682]">LinkedIn profile</a>
          </div>
        </header>

        <section aria-labelledby="projects-heading" className={section}>
          <h2 id="projects-heading" className={heading}>Selected work</h2>
          <div className="grid gap-4 lg:grid-cols-3">
            {resume.projects.map((project) => (
              <article key={project.name} className="rounded-2xl border border-[#ded8ea] bg-white p-5 sm:p-6">
                <p className={label}>{project.name}</p>
                <h3 className="mt-2 text-lg font-semibold text-[#211b32]">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{project.details}</p>
                {project.url && <Link className="mt-4 inline-block text-sm font-semibold text-[#574682] underline underline-offset-4" href={project.url}>Explore Signal</Link>}
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="experience-heading" className={section}>
          <h2 id="experience-heading" className={heading}>Experience</h2>
          <ol className="space-y-0">
            {resume.experience.map(({ org, role, dates, details }) => (
              <li key={org} className="grid gap-2 border-b border-[#ded8ea] py-5 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_9rem] sm:gap-x-6">
                <div>
                  <h3 className="text-lg font-semibold text-[#211b32]">{org}</h3>
                  <p className="text-sm font-medium text-[#574682]">{role}</p>
                </div>
                <p className="text-sm tabular-nums text-[#574682] sm:text-right">{dates}</p>
                <p className="max-w-2xl text-sm leading-relaxed">{details}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="skills-heading" className={section}>
          <h2 id="skills-heading" className={heading}>Technical skills</h2>
          <dl className="grid gap-6 md:grid-cols-3">
            {resume.skills.map(({ title, items }) => (
              <div key={title}>
                <dt className="font-semibold text-[#211b32]">{title}</dt>
                <dd className="mt-1 text-sm leading-relaxed">{items}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="contact-heading" className="rounded-2xl bg-[#211b32] p-6 text-white sm:p-8">
          <h2 id="contact-heading" className="text-2xl font-semibold tracking-tight">Get in touch</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#e9dff9]">Connect on LinkedIn or tell OfRoot what you’re building.</p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold underline underline-offset-4">
            <a href={resume.linkedin}>Connect on LinkedIn</a>
            <Link href="/book">Discuss a project</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
