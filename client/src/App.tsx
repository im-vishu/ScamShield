import { MESSAGE_GRAPHEME_LIMIT } from '@scamshield/shared';

export function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <header className="border-b border-line bg-white">
        <div className="page-width flex min-h-16 items-center gap-3 font-heading text-xl font-bold">
          <svg
            aria-hidden="true"
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
          >
            <path
              d="M16 2.5L5 7V14.8C5 21.8 9.7 28.2 16 30C22.3 28.2 27 21.8 27 14.8V7L16 2.5Z"
              fill="#0F172A"
              stroke="#0D9488"
              strokeWidth="2"
            />
            <path
              d="M11.5 16.2L14.5 19.2L21 12.7"
              stroke="#14B8A6"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          ScamShield
        </div>
      </header>
      <main
        id="main-content"
        tabIndex={-1}
        className="page-width py-12 md:py-20"
      >
        <h1 className="max-w-3xl font-heading text-3xl font-bold tracking-tight md:text-5xl">
          Think Before You Click.
        </h1>
        <p className="mt-4 max-w-prose leading-relaxed">
          Received an unexpected request for money or personal details? Pause
          and verify it through a contact you already trust.
        </p>
        <section
          aria-labelledby="privacy-heading"
          className="mt-8 max-w-prose rounded-xl border border-line bg-white p-5 md:p-6"
        >
          <h2
            id="privacy-heading"
            className="font-heading text-xl font-semibold"
          >
            Before sharing a message
          </h2>
          <p className="mt-2 leading-relaxed">
            Remove passwords, one-time codes, UPI PINs and bank details. The
            message limit is {MESSAGE_GRAPHEME_LIMIT.toLocaleString('en-IN')}{' '}
            characters.
          </p>
        </section>
      </main>
    </>
  );
}
