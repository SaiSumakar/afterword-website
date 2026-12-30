import { useEffect, useRef, useState, type ReactNode } from "react";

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

/** Every screenshot has this shape. */
function Screenshot({ file, alt, first, className }: { file: string; alt: string; first?: boolean; className: string }) {
  return (
    <img
      src={`/screenshots/${file}`}
      alt={alt}
      width={864}
      height={1793}
      loading={first ? "eager" : "lazy"}
      fetchPriority={first ? "high" : undefined}
      className={`h-auto ${className}`}
    />
  );
}

/** The app with a note from it laid on top. Runs off the bottom of the sage. */
function Showcase() {
  const { caption, quote, thought, book, author } = hero.exampleNote;
  return (
    <div className="relative mx-auto h-[33rem] w-full max-w-md lg:h-[37rem] lg:max-w-none">
      <Screenshot
        first
        {...hero.screenshot}
        className="absolute top-0 -right-5 w-[16.5rem] rounded-3xl shadow-[0_24px_60px_-20px_rgb(0_0_0/0.5)] sm:right-0 lg:w-[18.25rem]"
      />
      <figure className="absolute bottom-3 left-0 w-56 animate-settle sm:bottom-5 sm:w-72 lg:-left-10 lg:w-[19rem]">
        <div className="relative rounded-2xl rounded-tl-md bg-paper px-5 pt-10 pb-5 text-ink shadow-[0_24px_50px_-18px_rgb(0_0_0/0.55)] sm:px-6 sm:pt-12 sm:pb-6">
          <div aria-hidden="true" className="ribbon absolute top-0 right-6 h-11 w-6 bg-ribbon" />
          <blockquote className="font-serif leading-snug sm:text-lg sm:leading-relaxed">“{quote}”</blockquote>
          <p className="mt-3 text-sm leading-normal">{thought}</p>
          <p className="mt-4 text-sm text-muted">
            <cite className="font-semibold text-ink not-italic">{book}</cite> by {author}
          </p>
        </div>
        <figcaption className="mt-2 text-xs text-mist sm:text-sm">{caption}</figcaption>
      </figure>
    </div>
  );
}

function Hero() {
  return (
    <header className="overflow-hidden bg-sage text-paper">
      <div className={container}>
        <div className="flex items-center gap-3 py-6">
          <img src="/logo.png" alt="" width={40} height={40} />
          <span className="text-lg font-semibold">{site.name}</span>
        </div>
        <div className="grid items-center gap-14 pt-10 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-20 lg:pt-12">
          <div className="lg:pb-20">
            <h1>
              <span className="block text-5xl leading-[1.08] font-medium tracking-tight sm:text-6xl xl:text-7xl">
                {hero.tagline}
              </span>{" "}
              <span className="mt-5 block font-sans text-lg leading-snug font-semibold text-balance sm:text-xl">{hero.kind}</span>
            </h1>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-mist">{hero.intro}</p>
            <DownloadButton place="hero" className="mt-9 bg-paper text-sage hover:bg-mist" />
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm text-mist">
              {hero.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
          <Showcase />
        </div>
      </div>
    </header>
  );
}

/** One part of what the app does beside a picture of it. The picture swaps sides from one part to the next. */
function Feature({ feature: { title, file, alt, items }, flipped }: { feature: (typeof features)[number]; flipped: boolean }) {
  return (
    <section className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-20`}>
      <div className={`flex h-96 justify-center overflow-hidden rounded-3xl bg-mist pt-8 lg:h-[35rem] lg:pt-12 ${flipped ? "" : "lg:order-last"}`}>
        <Screenshot file={file} alt={alt} className="w-60 self-start rounded-t-3xl lg:w-[18.75rem]" />
      </div>
      <div>
        <h2 className="text-3xl leading-tight font-medium sm:text-4xl">{title}</h2>
        <ul className="mt-7 grid max-w-prose gap-6 lg:mt-9">
          {items.map((item) => (
            <li key={item.title}>
              <h3 className="font-serif text-xl font-medium">{item.title}</h3>
              <p className="mt-1 leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Arrow({ label, back, off, onClick }: { label: string; back?: boolean; off: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      // Not `disabled`, which would drop the keyboard's place at the last picture.
      aria-disabled={off}
      onClick={onClick}
      className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-sage text-sage transition-[opacity,background-color] hover:bg-mist aria-disabled:cursor-default aria-disabled:opacity-35 aria-disabled:hover:bg-transparent"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2">
        <path d={back ? "m15 6-6 6 6 6" : "m9 6 6 6-6 6"} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

function Screenshots() {
  const strip = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState({ start: true, end: false });

  useEffect(() => {
    const el = strip.current!;
    const update = () => setAt({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  /** To the next picture, or back one. */
  const move = (by: 1 | -1) => {
    const [first, second] = strip.current!.querySelectorAll("li");
    strip.current!.scrollBy({ left: by * (second.offsetLeft - first.offsetLeft) });
  };

  return (
    <section className="py-16 sm:py-24">
      <div className={`${container} flex min-h-12 items-center justify-between gap-6`}>
        <h2 className="text-3xl leading-tight font-medium sm:text-4xl">{screenshots.title}</h2>
        {/* Phones swipe. On a wide screen where every picture fits, there is nothing to move. */}
        {!(at.start && at.end) && (
          <div className="hidden gap-3 sm:flex">
            <Arrow back label="Previous picture" off={at.start} onClick={() => move(-1)} />
            <Arrow label="Next picture" off={at.end} onClick={() => move(1)} />
          </div>
        )}
      </div>
      {/* Swipes sideways; the first one lines up with the heading. */}
      <div
        ref={strip}
        role="region"
        aria-label={screenshots.title}
        tabIndex={0}
        className="mt-8 snap-x scroll-px-(--edge) overflow-x-auto pb-2 [--edge:1.25rem] [scrollbar-width:none] motion-safe:scroll-smooth sm:mt-10 sm:[--edge:max(2rem,calc((100%-72rem)/2+2rem))]"
      >
        <ul className="flex w-max gap-5 px-(--edge) sm:gap-7">
          {screenshots.items.map(({ file, caption, alt }) => (
            <li key={file} className="w-72 shrink-0 snap-start sm:w-80">
              <Screenshot file={file} alt={alt} className="w-full rounded-3xl border border-line" />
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

/** Closed until it is clicked. The answer is in the page either way, for search engines and for finding words on it. */
function Question({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="glide group">
      <summary className="-mx-3 flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 rounded-lg px-3 py-4 -outline-offset-4 transition-colors hover:text-sage [&::-webkit-details-marker]:hidden">
        <h3 className="font-serif text-xl font-medium">{question}</h3>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5 shrink-0 fill-none stroke-current stroke-2 text-sage transition-transform duration-300 group-open:rotate-180"
        >
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div>
        <p className="pr-11 pb-6 leading-relaxed text-muted">{answer}</p>
      </div>
    </details>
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

        <div className="grid gap-16 sm:gap-24 lg:gap-28">
          {features.map((feature, i) => (
            <Feature key={feature.title} feature={feature} flipped={i % 2 === 1} />
          ))}
        </div>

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
          <div className="max-w-prose divide-y divide-line border-y border-line">
            {questions.items.map(({ question, answer }) => (
              <Question key={question} question={question} answer={answer} />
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
