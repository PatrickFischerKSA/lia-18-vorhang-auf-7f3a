"use client";

import { useState } from "react";

const operas = [
  { title: "Moses und Aron", vibe: "Goldenes Kalb, grosse Fragen, null Langeweile.", tag: "monumental" },
  { title: "If I do not return", vibe: "Hania Rani, Renaissance und futuristische Magie.", tag: "mystisch" },
  { title: "Doctor Atomic", vibe: "Kernphysik als Oper. Ganz normaler Göttitag.", tag: "explosiv" },
  { title: "Angels in America", vibe: "Grosses Gefühl, grosse Bühne, grosse Engel.", tag: "episch" },
  { title: "Rachmaninow – Die drei Opern", vibe: "Warum eine Oper, wenn man drei haben kann?", tag: "maximal" },
  { title: "Das Rheingold", vibe: "Götter, Gold und Familiendrama. Passt also.", tag: "legendär" },
];

export default function Home() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const [opened, setOpened] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <main>
      <section className="hero">
        <div className="hero-photo" style={{ backgroundImage: `linear-gradient(90deg,rgba(10,8,5,.2),rgba(10,8,5,.72)),url('${basePath}/photos/lia-18.jpg')` }} aria-hidden="true" />
        <div className="grain" />
        <nav><span>22 · 08 · 2026</span><span>AKT I / 18 JAHRE</span></nav>
        <div className="hero-copy">
          <p className="eyebrow">Vorhang auf für</p>
          <h1>LIA<sup>18</sup></h1>
          <p className="hero-line">Vom Schnuller zum Scheinwerferlicht.</p>
          <button className="ticket-button" onClick={() => setOpened(true)}>
            Geschenk öffnen <span>↘</span>
          </button>
        </div>
        <p className="side-note">Eine Produktion von Götti Patrick</p>
      </section>

      <section className="cold-open">
        <div>
          <span className="act">DER AUFHÄNGER</span>
          <h2>Bevor wir anfangen:<br />Das musst du sehen.</h2>
        </div>
        <a className="insta-card" href="https://www.instagram.com/p/Dacz_OEoAm_/?hl=de" target="_blank" rel="noreferrer">
          <span className="insta-icon">◎</span>
          <span><b>Open first.</b><small>Instagram-Geheimauftrag für Lia</small></span>
          <i>↗</i>
        </a>
      </section>

      <section className="timeline">
        <div className="timeline-intro">
          <span className="act">KURZER RÜCKBLICK</span>
          <h2>18 Jahre<br />in 18 Sekunden.</h2>
          <p>Die Dramaturgie war von Anfang an stark.</p>
        </div>
        <figure className="photo photo-one"><img src={`${basePath}/photos/lia-baby-wow.jpg`} alt="Lia als Baby mit grossen Augen"/><figcaption><b>2008</b> Als Lia realisiert, dass sie sich ihre Oper erst in 18 Jahren aussuchen darf.</figcaption></figure>
        <figure className="photo photo-two"><img src={`${basePath}/photos/lia-zeremonie.jpg`} alt="Lia als Baby bei einer Feier"/><figcaption><b>Probe 1</b> Text noch nicht ganz gelernt. Ausdruck: Weltklasse.</figcaption></figure>
        <figure className="photo photo-three"><img src={`${basePath}/photos/lia-goetti.jpg`} alt="Lia als Baby auf dem Arm von Götti Patrick"/><figcaption><b>Mit Götti</b> Wir üben schon mal den seriösen Kulturgesichtsausdruck.</figcaption></figure>
        <figure className="photo photo-four"><img src={`${basePath}/photos/lia-dinner.jpg`} alt="Lia als Baby beim gemeinsamen Abendessen"/><figcaption><b>Foreshadowing</b> Abendessen war schon damals Teil des Vertrags.</figcaption></figure>
      </section>

      <section className="invitation" id="geschenk">
        <div className="invite-heading">
          <span className="act light">DAS GESCHENK</span>
          <h2>Du wählst.<br /><em>Ich lade ein.</em></h2>
          <p>Eine Oper für uns zwei — inklusive Abendessen davor oder danach. Kulinarische Dramaturgie entscheiden wir gemeinsam.</p>
        </div>
        <div className="opera-list">
          {operas.map((opera, index) => (
            <button key={opera.title} className={selected === opera.title ? "opera active" : "opera"} onClick={() => setSelected(opera.title)}>
              <span className="num">0{index + 1}</span><span className="opera-copy"><b>{opera.title}</b><small>{opera.vibe}</small></span><span className="tag">{opera.tag}</span><span className="pick">{selected === opera.title ? "✓" : "+"}</span>
            </button>
          ))}
          <button className={selected === "Eigener Vorschlag" ? "opera active wildcard" : "opera wildcard"} onClick={() => setSelected("Eigener Vorschlag")}>
            <span className="num">07</span><span className="opera-copy"><b>Dein eigener Vorschlag</b><small>Plot Twist: Du hast längst eine bessere Idee.</small></span><span className="tag">Joker</span><span className="pick">{selected === "Eigener Vorschlag" ? "✓" : "+"}</span>
          </button>
        </div>
        <a className="programme-link" href="https://planes-sit-wl6.craft.me/lcEfAypBgCuRcn" target="_blank" rel="noreferrer">Alle Vorschläge im Original ansehen ↗</a>
        {selected && <div className="selection-toast" role="status">Ausgezeichnete Wahl: <b>{selected}</b>. Jetzt Götti Patrick Bescheid geben! 🎭</div>}
      </section>

      <section className="finale">
        <img src={`${basePath}/photos/lia-18.jpg`} alt="Lia lächelt" />
        <div className="finale-copy">
          <span className="act">FINALE</span>
          <h2>Liebe Lia,</h2>
          <p>ich wünsche dir zum 18. Geburtstag ganz viel Freude, Mut, wunderbare Überraschungen — und immer einen guten Platz, wenn das Leben wieder grosses Theater macht.</p>
          <p>Ich freue mich riesig auf unseren gemeinsamen Abend.</p>
          <div className="signature">Alles Liebe<br /><b>dein Götti Patrick</b> ♥</div>
        </div>
      </section>

      <footer><span>ENDE — ODER EHER: JETZT GEHT'S LOS.</span><span>18 / 2026</span></footer>

      {opened && <div className="modal-backdrop" onClick={() => setOpened(false)}>
        <div className="gift-modal" role="dialog" aria-modal="true" aria-label="Dein Geburtstagsgeschenk" onClick={(e) => e.stopPropagation()}>
          <button className="close" aria-label="Schliessen" onClick={() => setOpened(false)}>×</button>
          <img src={`${basePath}/photos/lia-mama.jpg`} alt="Lia als Baby auf dem Arm ihrer Mutter" />
          <div><span className="act">ÜBERRASCHUNG!</span><h2>Oper + Dinner<br />mit deinem Götti.</h2><p>Du bestimmst die Vorstellung. Ich kümmere mich um Tickets, Essen und fachkundige Kommentare in der Pause.</p><button onClick={() => {setOpened(false); document.getElementById("geschenk")?.scrollIntoView({behavior:"smooth"});}}>Oper aussuchen ↓</button></div>
        </div>
      </div>}
    </main>
  );
}
