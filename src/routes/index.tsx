import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

const excuses = [
  "I was busy fighting off ninjas. You know how it is.",
  "My calendar was stuck in last week. I blame the calendar.",
  "I wanted to extend your birthday celebrations. You’re welcome.",
  "A time-travel experiment went mildly, spectacularly wrong.",
  "I was waiting for the perfect moment. Then I missed it.",
  "The birthday cake told me to make the good wishes last longer.",
];

const compliments = [
  {
    icon: "🌟",
    title: "One of a kind",
    detail: "There’s only one Muneeb, and that’s already a pretty great thing.",
  },
  {
    icon: "😄",
    title: "Top-tier energy",
    detail: "You make even an ordinary day feel like something worth celebrating.",
  },
  {
    icon: "🤝",
    title: "A real one",
    detail: "Kind, dependable, and always the friend people are lucky to have.",
  },
  {
    icon: "🧠",
    title: "Clever by nature",
    detail: "You bring good ideas, good perspective, and excellent company.",
  },
  {
    icon: "💛",
    title: "Big-hearted",
    detail: "You have a way of making the people around you feel seen.",
  },
  {
    icon: "🎉",
    title: "Celebration-worthy",
    detail: "Honestly, one birthday just isn’t enough to celebrate you.",
  },
];

const floatingSymbols = ["✦", "🎈", "✧", "·", "🎉", "✦", "🎈", "✧", "·", "🎈", "✦", "🎉"];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Belated Birthday, Muneeb! | A Little Birthday Magic" },
      {
        name: "description",
        content: "A little late, a lot of love: an interactive birthday surprise for Muneeb.",
      },
      { property: "og:title", content: "Happy Belated Birthday, Muneeb!" },
      {
        property: "og:description",
        content: "A little late, a lot of love: an interactive birthday surprise for Muneeb.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BirthdayPage,
});

function BirthdayPage() {
  const [excuseIndex, setExcuseIndex] = useState(-1);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [apologyAccepted, setApologyAccepted] = useState(false);
  const [confettiBurst, setConfettiBurst] = useState(false);
  const [candlesBlown, setCandlesBlown] = useState(false);

  const acceptApology = () => {
    setApologyAccepted(true);
    setConfettiBurst(true);
    window.setTimeout(() => setConfettiBurst(false), 1800);
  };

  const toggleCard = (index: number) => {
    setFlippedCards((current) =>
      current.includes(index) ? current.filter((card) => card !== index) : [...current, index],
    );
  };

  return (
    <div className="birthday-page">
      <div className="floating-celebration" aria-hidden="true">
        {floatingSymbols.map((symbol, index) => (
          <span key={`${symbol}-${index}`}>{symbol}</span>
        ))}
      </div>
      {confettiBurst && (
        <div className="confetti-burst" aria-hidden="true">
          {Array.from({ length: 40 }, (_, index) => (
            <span className={`burst-drift-${index % 10}`} key={index} />
          ))}
        </div>
      )}

      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="For Muneeb, back to the top">
          <span className="wordmark-spark">✦</span> for Muneeb
        </a>
        <nav className="site-nav" aria-label="Birthday page sections">
          <a href="#excuse">The excuse</a>
          <a href="#awesome">The good stuff</a>
          <a href="#cake">The cake</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="birthday-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-star">✦</span> A very important belated announcement
            </p>
            <h1 id="birthday-title">
              Happy Belated Birthday, <span>Muneeb!</span>
            </h1>
            <p className="hero-subtitle">
              Fashionably late, as always... <em>please forgive me!</em>
            </p>
            <p className="hero-note">
              The day may have passed. The birthday love absolutely has not.
            </p>
            <div className="hero-actions">
              <button className="button button-primary" type="button" onClick={acceptApology}>
                <span>Accept My Apology</span>
                <span aria-hidden="true">♡</span>
              </button>
              <a className="text-link" href="#excuse">
                Hear my excuse <span aria-hidden="true">↓</span>
              </a>
            </div>
            {apologyAccepted && (
              <div className="thank-you-pop" role="status">
                <span className="thank-you-icon" aria-hidden="true">
                  🥹
                </span>
                <span>
                  <strong>Oh, what a relief!</strong> You’re a gem. I owe you cake. Probably two.
                </span>
                <button
                  className="dismiss-button"
                  type="button"
                  aria-label="Dismiss message"
                  onClick={() => setApologyAccepted(false)}
                >
                  ×
                </button>
              </div>
            )}
          </div>
          <div className="birthday-stamp" aria-hidden="true">
            <span className="stamp-top">ONE DAY LATE</span>
            <span className="stamp-heart">♥</span>
            <span className="stamp-bottom">STILL ALL LOVE</span>
          </div>
          <a className="scroll-cue" href="#excuse">
            <span>Scroll for the very serious explanation</span>
            <span aria-hidden="true">↓</span>
          </a>
        </section>

        <section
          className="content-section excuse-section"
          id="excuse"
          aria-labelledby="excuse-title"
        >
          <div className="section-heading">
            <p className="eyebrow">
              <span className="eyebrow-star">01</span> The official excuse generator
            </p>
            <h2 id="excuse-title">
              I can explain.
              <br />
              <span>Probably.</span>
            </h2>
            <p>Choose your own level of believability.</p>
          </div>
          <div className="excuse-panel">
            <div className="excuse-quotation" aria-hidden="true">
              “
            </div>
            <p className="excuse-copy" aria-live="polite">
              {excuseIndex < 0
                ? "The truth is... I got so busy celebrating you in my head, I forgot to tell you out loud."
                : excuses[excuseIndex]}
            </p>
            <button
              className="button button-secondary"
              type="button"
              onClick={() => setExcuseIndex((current) => (current + 1) % excuses.length)}
            >
              <span aria-hidden="true">↻</span> Give me another excuse
            </button>
            <span className="excuse-disclaimer">100% made up. 0% legally admissible.</span>
          </div>
        </section>

        <section
          className="content-section awesome-section"
          id="awesome"
          aria-labelledby="awesome-title"
        >
          <div className="section-heading section-heading-centered">
            <p className="eyebrow">
              <span className="eyebrow-star">02</span> A completely objective assessment
            </p>
            <h2 id="awesome-title">
              Why Muneeb is <span>awesome</span>
            </h2>
            <p>A few of the many reasons. Tap one for the full review.</p>
          </div>
          <div className="compliment-grid">
            {compliments.map((compliment, index) => {
              const isFlipped = flippedCards.includes(index);
              return (
                <button
                  className={`compliment-card${isFlipped ? " compliment-card--flipped" : ""}`}
                  type="button"
                  key={compliment.title}
                  aria-pressed={isFlipped}
                  onClick={() => toggleCard(index)}
                >
                  <span className="compliment-card-inner">
                    <span className="compliment-face compliment-front">
                      <span className="compliment-icon" aria-hidden="true">
                        {compliment.icon}
                      </span>
                      <span className="compliment-title">{compliment.title}</span>
                      <span className="compliment-hint">
                        tap to reveal <span aria-hidden="true">↗</span>
                      </span>
                    </span>
                    <span className="compliment-face compliment-back">
                      <span className="compliment-back-label">THE VERDICT</span>
                      <span className="compliment-detail">{compliment.detail}</span>
                      <span className="compliment-back-heart" aria-hidden="true">
                        ♥
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="message-section" aria-labelledby="message-title">
          <div className="message-ornament" aria-hidden="true">
            ✦ ♥ ✦
          </div>
          <p className="eyebrow">A little note, just for you</p>
          <h2 id="message-title">
            In all seriousness, <span>thank you.</span>
          </h2>
          <p className="heartfelt-copy">
            I’m really grateful to have you in my life, Muneeb. You make the good days brighter and
            the ordinary ones a lot more fun. I hope this next year brings you all the joy, big
            wins, good surprises, and reasons to laugh that you deserve.
          </p>
          <p className="heartfelt-signoff">
            Your very late, very lucky friend <span aria-hidden="true">♥</span>
          </p>
        </section>

        <section className="content-section cake-section" id="cake" aria-labelledby="cake-title">
          <div className="section-heading section-heading-centered">
            <p className="eyebrow">
              <span className="eyebrow-star">03</span> The birthday finale
            </p>
            <h2 id="cake-title">
              Make a wish, <span>Muneeb.</span>
            </h2>
            <p>Tap the cake to blow out the candles.</p>
          </div>
          <button
            className={`cake-button${candlesBlown ? " cake-button--blown" : ""}`}
            type="button"
            onClick={() => setCandlesBlown((blown) => !blown)}
            aria-label={
              candlesBlown
                ? "Relight Muneeb's birthday candles"
                : "Blow out Muneeb's birthday candles"
            }
            aria-pressed={candlesBlown}
          >
            <span className="cake-candles" aria-hidden="true">
              <span className="candle">
                <span className="candle-flame" />
              </span>
              <span className="candle candle-coral">
                <span className="candle-flame" />
              </span>
              <span className="candle candle-mint">
                <span className="candle-flame" />
              </span>
              <span className="candle">
                <span className="candle-flame" />
              </span>
              <span className="candle candle-coral">
                <span className="candle-flame" />
              </span>
            </span>
            <span className="cake-tier cake-tier-top" />
            <span className="cake-tier cake-tier-bottom">
              <span className="cake-decoration">✦ ♥ ✦</span>
            </span>
            <span className="cake-plate" />
          </button>
          <p
            className={`cake-message${candlesBlown ? " cake-message--visible" : ""}`}
            aria-live="polite"
          >
            {candlesBlown
              ? "Wish made! May your year be every bit as wonderful as you are. ✨"
              : "Your wish is waiting..."}
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <span>Made with love (and a very questionable sense of timing)</span>
        <span className="footer-heart" aria-hidden="true">
          ♥
        </span>
        <a href="#top">Back to the birthday boy ↑</a>
      </footer>
    </div>
  );
}
