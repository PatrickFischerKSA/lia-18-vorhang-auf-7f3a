"use client";

import { useRef, useState, type CSSProperties } from "react";

const operas = [
  { title: "Moses und Aron", vibe: "Goldenes Kalb, grosse Fragen, null Langeweile.", place: "Grosse Bühne · Theater Basel", tag: "monumental", url: "https://www.theater-basel.ch/de/mosesundaron" },
  { title: "If I do not return", vibe: "Hania Rani, Renaissance und futuristische Magie.", place: "Elisabethenkirche · Basel", tag: "mystisch", url: "https://www.theater-basel.ch/de/ifidonotreturn" },
  { title: "Doctor Atomic", vibe: "Kernphysik als Oper. Ganz normaler Göttitag.", place: "Hauptbühne · Opernhaus Zürich", tag: "explosiv", url: "https://www.opernhaus.ch/spielplan/kalendarium/doctor-atomic/2026-2027/" },
  { title: "Angels in America", vibe: "Grosses Gefühl, grosse Bühne, grosse Engel.", place: "Theater Winterthur", tag: "episch", url: "https://www.opernhaus.ch/spielplan/kalendarium/angels-in-america/2026-2027/" },
  { title: "Rachmaninow – Die drei Opern", vibe: "Warum eine Oper, wenn man drei haben kann?", place: "Hauptbühne · Opernhaus Zürich", tag: "maximal", url: "https://www.opernhaus.ch/spielplan/kalendarium/rachmaninov-die-drei-opern/2026-2027/" },
  { title: "Das Rheingold", vibe: "Götter, Gold und Familiendrama. Passt also.", place: "Hauptbühne · Opernhaus Zürich", tag: "legendär", url: "https://www.opernhaus.ch/spielplan/kalendarium/das-rheingold/2026-2027/" },
];

const tinsel = Array.from({ length: 38 }, (_, index) => ({
  left: (index * 37) % 101,
  delay: -((index * 0.47) % 9),
  duration: 6 + ((index * 23) % 50) / 10,
  drift: ((index * 41) % 180) - 90,
  rotate: (index * 67) % 360,
}));

export default function Home() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const [opened, setOpened] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const musicAttempted = useRef(false);

  const startMusic = () => {
    if (musicAttempted.current) return;
    musicAttempted.current = true;
    audioRef.current?.play().then(() => setMusicOn(true)).catch(() => undefined);
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    musicAttempted.current = true;
    if (audio.paused) {
      void audio.play().then(() => setMusicOn(true));
    } else {
      audio.pause();
      setMusicOn(false);
    }
  };

  return (
    <main onPointerDownCapture={startMusic}>
      <audio ref={audioRef} src={`${basePath}/mit-18.mp3`} preload="auto" loop />
      <button className={`music-toggle ${musicOn ? "playing" : ""}`} onClick={toggleMusic} aria-label={musicOn ? "Musik pausieren" : "Musik abspielen"}>
        <span>{musicOn ? "♫" : "♪"}</span>{musicOn ? "Musik an" : "Musik ab"}
      </button>
      <div className="tinsel-rain" aria-hidden="true">
        {tinsel.map((piece, index) => (
          <i key={index} style={{
            "--x": `${piece.left}vw`,
            "--delay": `${piece.delay}s`,
            "--duration": `${piece.duration}s`,
            "--drift": `${piece.drift}px`,
            "--rotate": `${piece.rotate}deg`,
          } as CSSProperties} />
        ))}
      </div>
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
        <figure className="photo photo-two"><img src={`${basePath}/photos/lia-zeremonie.jpg`} alt="Lia als Baby bei einer Feier"/><figcaption><b>Probe 1</b> Text noch nicht ganz gelernt.</figcaption></figure>
        <figure className="photo photo-three"><img src={`${basePath}/photos/lia-goetti.jpg`} alt="Lia als Baby auf dem Arm ihres Papas"/><figcaption><b>Mit Papa</b> Ewige Jugend.</figcaption></figure>
        <figure className="photo photo-four"><img src={`${basePath}/photos/lia-dinner.jpg`} alt="Lia als Baby beim gemeinsamen Abendessen"/><figcaption><b>Foreshadowing</b> Essen war schon damals Teil des Vertrags.</figcaption></figure>
      </section>

      <section className="invitation" id="geschenk">
        <div className="invite-heading">
          <span className="act light">DAS GESCHENK</span>
          <h2>Du wählst.<br /><em>Ich lade ein.</em></h2>
          <p>Ein Opernbesuch — inklusive Abendessen.</p>
        </div>
        <div className="opera-list">
          {operas.map((opera, index) => (
            <a key={opera.title} className="opera" href={opera.url} target="_blank" rel="noreferrer">
              <span className="num">0{index + 1}</span><span className="opera-copy"><b>{opera.title}</b><small>{opera.vibe}</small><small className="place">⌖ {opera.place}</small></span><span className="tag">{opera.tag}</span><span className="pick" aria-hidden="true">↗</span>
            </a>
          ))}
          <button className={selected === "Eigener Vorschlag" ? "opera active wildcard" : "opera wildcard"} onClick={() => setSelected("Eigener Vorschlag")}>
            <span className="num">07</span><span className="opera-copy"><b>Dein eigener Vorschlag</b><small>Plot Twist: Du hast längst eine bessere Idee.</small></span><span className="tag">Joker</span><span className="pick">{selected === "Eigener Vorschlag" ? "✓" : "+"}</span>
          </button>
        </div>
        {selected && <div className="selection-toast" role="status">Ausgezeichnete Wahl: <b>{selected}</b>. Jetzt Götti Patrick Bescheid geben! 🎭</div>}
      </section>

      <section className="finale">
        <img src={`${basePath}/photos/lia-18.jpg`} alt="Lia lächelt" />
        <div className="finale-copy">
          <span className="act">FINALE</span>
          <h2>Liebe Lia,</h2>
          <p>ich wünsche dir zum 18. Geburtstag alles erdenklich Gute, ganz viel Freude, Mut, wunderbare Überraschungen — und immer einen guten Platz, wenn das Leben wieder grosses Theater macht.</p>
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
