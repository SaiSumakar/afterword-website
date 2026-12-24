import type { ReactNode } from "react";

import {
  downloadLabel,
  feedback,
  feedbackEmail,
  features,
  footer,
  hero,
  install,
  links,
  privacy,
  questions,
  screenshots,
  site,
  why,
} from "./content";

const container = "mx-auto w-full max-w-6xl px-5 sm:px-8";
const button =
  "inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full px-7 font-semibold transition-colors";

/** `place` tells the two download buttons apart in Umami. */
function DownloadButton({ place, className }: { place: string; className: string }) {
  return (
    <a
      href={links.download}
      data-umami-event="download-apk"
      data-umami-event-place={place}
      className={`${button} ${className}`}
    >
      {downloadLabel}
    </a>
  );
}

/** Heading on the left and content on the right; stacked on phones. */
function Section({ title, className = "", children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <section className={`py-16 sm:py-24 ${className}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16`}>
        <h2 className="text-3xl leading-tight font-medium sm:text-4xl">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

function ExampleNote() {
  const { caption, quote, thought, book, author } = hero.exampleNote;
  return (
    <figure className="animate-settle">
      <div className="relative rounded-2xl rounded-l-md bg-paper px-7 pt-20 pb-8 text-ink shadow-[0_24px_60px_-24px_rgb(0_0_0/0.45)] sm:px-10 sm:pb-10">
        <div aria-hidden="true" className="ribbon absolute top-0 right-8 h-16 w-8 bg-ribbon sm:right-10" />
        <blockquote className="font-serif text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">“{quote}”</blockquote>
        <p className="mt-6 leading-relaxed">{thought}</p>
        <p className="mt-8 text-sm text-muted">
          <cite className="font-semibold text-ink not-italic">{book}</cite> by {author}
        </p>
      </div>
      <figcaption className="mt-4 text-sm text-mist">{caption}</figcaption>
    </figure>
  );
}

function Hero() {
  return (
    <header className="bg-sage text-paper">
      <div className={container}>
        <div className="flex items-center gap-3 py-6">
          <img src="/logo.png" alt="" width={40} height={40} />
          <span className="text-lg font-semibold">{site.name}</span>
        </div>
        <div className="grid items-center gap-14 pt-10 pb-16 sm:pt-16 sm:pb-24 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <h1 className="text-5xl leading-[1.08] font-medium tracking-tight sm:text-6xl lg:text-7xl">{hero.tagline}</h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-mist">{hero.intro}</p>
            <DownloadButton place="hero" className="mt-9 bg-paper text-sage hover:bg-mist" />
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm text-mist">
              {hero.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
          <ExampleNote />
        </div>
      </div>
    </header>
  );
}

function Screenshots() {
  return (
    <section className="py-16 sm:py-24">
      <div className={container}>
        <h2 className="text-3xl leading-tight font-medium sm:text-4xl">{screenshots.title}</h2>
      </div>
      {/* Swipes sideways; the first one lines up with the heading. */}
      <div role="region" aria-label={screenshots.title} tabIndex={0} className="mt-10 snap-x scroll-px-(--edge) overflow-x-auto pb-6 [--edge:1.25rem] [scrollbar-color:var(--color-line)_transparent] sm:[--edge:max(2rem,calc((100%-72rem)/2+2rem))]">
        <ul className="flex w-max gap-5 px-(--edge) sm:gap-7">
          {screenshots.items.map(({ file, caption, alt }) => (
            <li key={file} className="w-72 shrink-0 snap-start sm:w-80">
              <img
                src={`/screenshots/${file}`}
                alt={alt}
                width={864}
                height={1883}
                loading="lazy"
                className="h-auto w-full rounded-3xl border border-line"
              />
              <p className="mt-3 text-sm text-muted">{caption}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Install() {
  const unverified = site.showUnverifiedInstallSteps;
  const steps = unverified ? install.unverifiedSteps : install.steps;
  return (
    <Section title={install.title}>
      <p className="max-w-prose text-lg leading-relaxed">{unverified ? install.unverifiedIntro : install.intro}</p>
      <ol className="mt-10 grid gap-8">
        {steps.map(({ title, text }, i) => (
          <li key={title} className="flex gap-5">
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-mist font-semibold text-sage"
            >
              {i + 1}
            </span>
            <div className="max-w-prose pt-1">
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1 leading-relaxed text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <DownloadButton place="install" className="mt-10 bg-sage text-paper hover:bg-sage-dark" />
      <p className="mt-6 max-w-prose text-sm leading-relaxed text-muted">{install.updateNote}</p>
    </Section>
  );
}

function openFeedbackEmail() {
  const { user, domain, subject } = feedbackEmail;
  window.location.href = `mailto:${user}@${domain}?subject=${encodeURIComponent(subject)}`;
}

export default function App() {
  return (
    <div className="bg-paper font-sans text-ink">
      <Hero />
      <main>
        <Section title={why.title}>
          <div className="grid max-w-prose gap-5 text-lg leading-relaxed">
            {why.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Section>

        <Section title={features.title} className="pt-0! sm:pt-0!">
          <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {features.items.map(({ title, text }) => (
              <li key={title}>
                <h3 className="font-serif text-xl font-medium">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Screenshots />

        <Section title={privacy.title} className="bg-mist">
          <div className="grid max-w-prose gap-5 text-lg leading-relaxed">
            {privacy.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Section>

        <Install />

        <Section title={questions.title} className="pt-0! sm:pt-0!">
          <div className="grid max-w-prose gap-8">
            {questions.items.map(({ question, answer }) => (
              <div key={question}>
                <h3 className="font-serif text-xl font-medium">{question}</h3>
                <p className="mt-2 leading-relaxed text-muted">{answer}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title={feedback.title} className="pt-0! sm:pt-0!">
          <p className="max-w-prose text-lg leading-relaxed">{feedback.text}</p>
          <button
            type="button"
            onClick={openFeedbackEmail}
            data-umami-event="send-feedback"
            className={`${button} mt-7 border border-sage text-sage hover:bg-mist`}
          >
            {feedback.button}
          </button>
        </Section>
      </main>

      <footer className="bg-sage text-sm text-mist">
        <div className={`${container} flex flex-col gap-5 py-10 sm:flex-row sm:items-center sm:justify-between`}>
          <div>
            <p>{footer.copyright}</p>
            {site.umamiWebsiteId && <p className="mt-1">{footer.analyticsNote}</p>}
          </div>
          <ul className="-mx-2 flex flex-wrap gap-x-4">
            {footer.links.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="inline-flex min-h-11 items-center px-2 underline-offset-4 hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  );
}
