// Certifications.tsx: section 03. Text rows, not badge images.
// Each one ties back to what you built with it ("Applied in").
import { certifications } from "../data/content";
import "./Certifications.css";

export default function Certifications() {
  return (
    <section id="certifications" className="certs container">
      <p className="eyebrow">03 · Certifications</p>
      <h2 className="certs__title">Learning I've put to work.</h2>

      <ul className="certs__list">
        {certifications.map((cert) => (
          <li key={cert.name} className="certs__item">
            <span className="certs__issuer">{cert.issuer}</span>

            <div>
              <p className="certs__name">{cert.name}</p>
              {/* Only show "Applied in" if this cert has it (it's optional) */}
              {cert.appliedIn && (
                <p className="certs__applied">Applied in: {cert.appliedIn}</p>
              )}
            </div>

            <div className="certs__meta">
              <span>{cert.date}</span>
              {/* Show the Verify link only once a real URL replaces the placeholder */}
              {cert.verifyUrl.startsWith("http") && (
                <a href={cert.verifyUrl} target="_blank" rel="noreferrer">
                  Verify →
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}