import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const caption = 'Missing a Rewind? Submit it';

function ScrambleCaption() {
  const element = useRef<HTMLParagraphElement>(null);
  const [words, setWords] = useState(caption.split(' '));
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    let played = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || played) return;
      played = true;
      const start = performance.now();
      let last = 0;
      timer = setInterval(() => {
        const elapsed = performance.now() - start;
        if (elapsed >= 1060) { setWords(caption.split(' ')); clearInterval(timer); return; }
        if (elapsed - last < 65) return;
        last = elapsed;
        setWords(caption.split(' ').map((word, index) => {
          const progress = Math.max(0, Math.min(1, (elapsed - index * 15) / 1000));
          const settled = Math.ceil(word.length * progress);
          return word.slice(0, settled) + Array.from({ length: word.length - settled }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join('');
        }));
      }, 25);
    });
    observer.observe(element.current!);
    return () => { observer.disconnect(); clearInterval(timer); };
  }, []);
  return (
    <p ref={element} aria-label={caption} className="caption">
      <span aria-hidden="true">{words.map((word, i) => <span className="word" key={i}>{word}{i < 3 ? ' ' : ''}</span>)}</span>
    </p>
  );
}

export function CTA() {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <img className="rings" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 600'%3E%3Cdefs%3E%3CradialGradient id='g' cx='50%25' cy='50%25' r='50%25'%3E%3Cstop offset='0%25' stop-color='%239600ff' stop-opacity='0.3'/%3E%3Cstop offset='100%25' stop-color='%23ffa8bb' stop-opacity='0'/%3E%3C/radialGradient%3E%3C/defs%3E%3Cellipse cx='720' cy='300' rx='720' ry='300' fill='url(%23g)'/%3E%3C/svg%3E" alt="" />
      <div className="section-padding">
        <div className="content">
          <div className="eyebrow">
            <svg aria-hidden="true" viewBox="0 0 11 11"><path d="M5.45455.6313a.45455.45455 0 0 0-.9091 0A4.091 4.091 0 0 1 .45455 4.7222a.45455.45455 0 0 0 0 .9091 4.091 4.091 0 0 1 4.0909 4.0909.45455.45455 0 0 0 .9091 0 4.091 4.091 0 0 1 4.0909-4.0909.45455.45455 0 0 0 0-.9091A4.091 4.091 0 0 1 5.45455.6313Z" fill="currentColor"/></svg>
            <ScrambleCaption />
          </div>
          <h1 id="cta-title">Every Rewind 2026, in one place.<br/><span>Missing one? Submit it.</span></h1>
          <Link className="cta-button" to="/submit"><span className="button-text">Submit a Rewind</span><span className="button-gradient" aria-hidden="true"/></Link>
        </div>
      </div>
    </section>
  );
}
