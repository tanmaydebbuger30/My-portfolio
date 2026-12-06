// LiveDemo.tsx: the showcase card for the featured project (harrisonjansma.com style).
// Left: pill, title, description, tech pills, buttons. Right: browser mockup + "Run it here".
import { projects } from "../data/content";
import "./LiveDemo.css";

function isUrl(value?: string) {
  return value !== undefined && value.startsWith("http");
}

export default function LiveDemo() {
  const demo = projects.find((p) => p.featured);
  if (!demo) return null; // no featured project = render nothing

  const hasLive = isUrl(demo.liveUrl);
  // new URL(...).host turns "https://app.example.com/page" into "app.example.com"
  const host = hasLive ? new URL(demo.liveUrl!).host : "{live URL}";

  return (
    <article className="demo">
      {/* ---------- Left side ---------- */}
      <div className="demo__text">
        <p className="demo__pill">▶ Live demo · You can try this one</p>
        <h3 className="demo__title">{demo.title}</h3>
        <p className="demo__description">{demo.demoDescription ?? demo.summary}</p>

        <ul className="demo__tags">
          {demo.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="demo__actions">
          {hasLive && (
            <a href={demo.liveUrl} className="btn demo__primary" target="_blank" rel="noreferrer">
              Open the live demo
            </a>
          )}
          {demo.writeupUrl && (
            <a href={demo.writeupUrl} className="btn">Read the write-up</a>
          )}
          {demo.links.map((link) => (
            <a key={link.href} href={link.href} className="btn" target="_blank" rel="noreferrer">
              {link.label} →
            </a>
          ))}
        </div>
      </div>

      {/* ---------- Right side: fake browser window ---------- */}
      <div className="browser" aria-hidden={!hasLive}>
        <div className="browser__bar">
          <span className="browser__dot" />
          <span className="browser__dot" />
          <span className="browser__dot" />
          <span className="browser__url">{host}</span>
        </div>

        <div className="browser__body">
          {demo.screenshot && (
            <img
              src={demo.screenshot}
              alt=""
              className="browser__shot"
              // hide the broken-image icon if the file isn't there yet
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          )}

          {hasLive && (
            <div className="browser__overlay">
              <a href={demo.liveUrl} className="browser__run" target="_blank" rel="noreferrer">
                ▶ Run it here
              </a>
              <p className="browser__hint">opens the real app in a new tab</p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}