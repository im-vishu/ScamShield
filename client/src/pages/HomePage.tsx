import {
  MessageComposer,
  type ComposerProps,
} from '../components/MessageComposer';
export function HomePage(props: ComposerProps) {
  const { text } = props;
  return (
    <>
      <div className="page-width hero">
        <div>
          <h1 id="page-heading" tabIndex={-1} className="hero-title">
            {text.headline}
          </h1>
          <p className="hero-copy">{text.intro}</p>
          <a className="guide-link" href="/#how-it-works">
            {text.how} <span aria-hidden="true">↓</span>
          </a>
        </div>
        <MessageComposer {...props} />
      </div>
      <section className="guidance" aria-labelledby="how-it-works">
        <div className="page-width">
          <h2 id="how-it-works" tabIndex={-1}>
            {text.how}
          </h2>
          <p>{text.stepsIntro}</p>
          <ol className="steps">
            {[
              [text.pause, text.pauseCopy],
              [text.pressure, text.pressureCopy],
              [text.verify, text.verifyCopy],
            ].map(([title, description]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
