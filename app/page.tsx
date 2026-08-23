"use client";

import { useRef, useState, type CSSProperties } from "react";

const operas = [
  { title: "Moses und Aron", vibe: "Goldenes Kalb, grosse Fragen, null Langeweile.", place: "Grosse Bühne · Theater Basel", tag: "Schönbergs Zwölftonoper", url: "https://www.theater-basel.ch/de/mosesundaron", facts: "Arnold Schönberg · Deutsch · Opernfragment · Zwölftonmusik", story: "Moses hat eine radikale Idee: einen unsichtbaren, unvorstellbaren Gott. Sein Bruder Aron muss sie dem Volk verständlich machen – und übersetzt sie in Bilder, Wunder und schliesslich das Goldene Kalb. Aus dem Bruderduell wird die Frage, ob eine reine Idee überhaupt vermittelbar ist.", sound: "Ein riesiger Chor, Sprechstimme für Moses und ein lyrischer Tenor für Aron. Die gesamte Partitur wächst aus einer einzigen Zwölftonreihe: dicht, dramatisch und überraschend körperlich.", fit: "du Schönbergs dodekaphonisches Opernfragment als Drama des Darstellungsverbots hören willst: Moses’ Sprechrolle beharrt auf dem bildlosen, unvorstellbaren Gott; Arons Tenor übersetzt den Gedanken in Wunder und Bilder. Das Goldene Kalb zeigt die zerstörerische Konsequenz dieser Übersetzung – bis Moses mit «O Wort, du Wort, das mir fehlt!» am eigenen Unvermögen zu sprechen scheitert.", sources: [["Wikipedia: Werkdaten & Handlung", "https://de.wikipedia.org/wiki/Moses_und_Aron"], ["Schönberg Center: Werk & Analyse", "https://schoenberg.at/de/schoenberg/kompositionen/moses-und-aron"], ["Pariser Oper: Figuren & Konflikt", "https://play.operadeparis.fr/en/p/moses-und-aron"]] },
  { title: "If I do not return", vibe: "Hania Rani, Renaissance und futuristische Magie.", place: "Elisabethenkirche · Basel", tag: "Rani-Klanginstallation", url: "https://www.theater-basel.ch/de/ifidonotreturn", facts: "Hania Rani · Uraufführung · Englisch · ca. 90 Minuten", story: "Eine neue, installative Klangreise zwischen John Dowlands Renaissance-Liedern, Hania Ranis Gegenwartssprache und Motiven aus Stanisław Lems «Solaris». Im Zentrum stehen Erinnerung, Entfernung und die Grenzen echter Verständigung.", sound: "Statt klassischer Nummernoper: Klavier, elektronische Klangräume und zwei aussergewöhnliche Stimmen in der Elisabethenkirche. Dowlands berühmte Melancholie trifft auf schwebenden Ambient-Sound.", fit: "du Hania Ranis Klavier- und Elektroniksprache mit zwei Solostimmen, Dowland-Texten und Motiven aus Lems «Solaris» als 90-minütige Raumkomposition in der Elisabethenkirche erleben willst.", sources: [["Naxos: Dowland und die Melancholie", "https://www.naxos.com/SharedFiles/pdf/rear/8.556840r.pdf"], ["Lem: Motive und Grenzen des Verstehens", "https://en.wikipedia.org/wiki/Stanis%C5%82aw_Lem"]] },
  { title: "Doctor Atomic", vibe: "Kernphysik als Oper. Ganz normaler Göttitag.", place: "Hauptbühne · Opernhaus Zürich", tag: "Adams’ Dokumentaroper", url: "https://www.opernhaus.ch/spielplan/kalendarium/doctor-atomic/2026-2027/", facts: "John Adams · Englisch · zwei Akte · Schweizer Erstaufführung", story: "Los Alamos, Juli 1945: In den Stunden vor dem ersten Atombombentest ringt Robert Oppenheimer mit Wissenschaft, militärischem Druck und der moralischen Dimension seiner Arbeit. Private Ängste und Weltgeschichte laufen auf denselben Countdown zu.", sound: "Pulsierende, farbintensive Orchestermusik mit minimalistischer Energie. Das Libretto montiert historische Dokumente, Physikhandbücher und Gedichte von Donne, Baudelaire und Muriel Rukeyser.", fit: "dich Oppenheimers moralischer Konflikt vor dem Trinity-Test interessiert und du pulsierende Minimal Music zu Originaldokumenten, Physiktexten und Gedichten hören willst.", sources: [["Met Opera: Handlung & Entstehung", "https://www.metopera.org/discover/education/educator-guides/doctor-atomic/the-operas-plot-creation/"], ["Berkeley: Making of an American Opera", "https://digicoll.lib.berkeley.edu/record/103620/files/doctor_atomic.pdf"]] },
  { title: "Angels in America", vibe: "Grosses Gefühl, grosse Bühne, grosse Engel.", place: "Theater Winterthur", tag: "Eötvös nach Kushner", url: "https://www.opernhaus.ch/spielplan/kalendarium/angels-in-america/2026-2027/", facts: "Péter Eötvös · nach Tony Kushner · Englisch · Schweizer Erstaufführung", story: "New York in der AIDS-Krise der 1980er: Beziehungen zerbrechen, Identitäten geraten ins Wanken und ein Engel kracht mitten in die Wirklichkeit. Die Oper verdichtet Kushners Gesellschaftspanorama zu einer Geschichte über Krankheit, Macht, Liebe und Veränderung.", sound: "Eötvös verbindet präzise Sprachrhythmen, Broadway-Echos, Jazzfarben und elektronische Verstärkung. Acht Sänger:innen wechseln durch zahlreiche Rollen – sehr theatralisch, schnell und filmisch geschnitten.", fit: "du Tony Kushners AIDS-Drama der 1980er als schnelle Ensembleoper mit Rollenwechseln, Jazzfarben, Broadway-Anklängen und Elektronik kennenlernen willst.", sources: [["Schott: Eötvös-Opernführer", "https://schott-production.s3.eu-central-1.amazonaws.com/public_content/element/320238/dl/Eoetvoes_Opernfuehrer_Innenseiten_WEB.pdf"], ["Guardian: Kushners Stück als Oper", "https://www.theguardian.com/music/2010/mar/22/tony-kushner-angels-in-america-opera"]] },
  { title: "Rachmaninow – Die drei Opern", vibe: "Warum eine Oper, wenn man drei haben kann?", place: "Hauptbühne · Opernhaus Zürich", tag: "Rachmaninows drei Einakter", url: "https://www.opernhaus.ch/spielplan/kalendarium/rachmaninov-die-drei-opern/2026-2027/", facts: "Drei Einakter · Russisch · nach Puschkin und Dante · selten gespielt", story: "Dreimal Liebe im Katastrophenmodus: In «Aleko» endet Eifersucht tödlich; im «Geizigen Ritter» vergiftet gehortetes Gold die Beziehung von Vater und Sohn; «Francesca da Rimini» führt ein Liebespaar direkt in Dantes Hölle.", sound: "Vom 19-jährigen Studenten bis zum reifen Klangmagier: dunkle Orchesterfarben, weit gespannte Melodien und jene melancholische Wucht, für die Rachmaninow berühmt ist. Atmosphäre gewinnt hier oft gegen nüchterne Handlung.", fit: "du drei kurze russische Tragödien mit spätromantischer Orchesterfülle hören willst: Eifersucht in «Aleko», Geldgier im «Geizigen Ritter» und Dantes Hölle in «Francesca da Rimini».", note: "Historischer Kontext: «Der geizige Ritter» übernimmt aus Puschkins Vorlage eine antisemitische Karikatur. Moderne Auseinandersetzungen mit dem Werk sollten diese nicht unkommentiert lassen.", sources: [["Boston Globe: Die drei Einakter", "https://www.bostonglobe.com/2022/09/09/arts/reappraising-rachmaninoff-his-three-operas/"], ["Parterre: Musik & Dramaturgie", "https://parterre.com/2022/09/28/rachmaninoff-three-ways/"], ["Opera North: Aleko in Kürze", "https://www.operanorth.co.uk/news/aleko-in-a-nutshell/"]] },
  { title: "Das Rheingold", vibe: "Götter, Gold und Familiendrama. Passt also.", place: "Hauptbühne · Opernhaus Zürich", tag: "Wagners Musikdrama", url: "https://www.opernhaus.ch/spielplan/kalendarium/das-rheingold/2026-2027/", facts: "Richard Wagner · Deutsch · Vorabend des «Ring» · ohne Pause", story: "Alberich verzichtet auf Liebe, raubt das Rheingold und schmiedet einen Ring mit Weltherrschaftspotenzial. Wotan braucht das Gold wiederum, um seine unbezahlte Luxusimmobilie Walhall zu finanzieren. Verträge brechen, Flüche wirken – der ganze «Ring» nimmt Fahrt auf.", sound: "Aus einem fast unhörbaren Es-Dur-Akkord wächst der Rhein. Danach erzählt ein Netz aus Leitmotiven von Figuren, Dingen und Ideen – im Grunde die musikalische Urform moderner Filmsoundtracks.", fit: "du Wagners «Ring» mit seinem kürzesten Teil beginnen und verfolgen willst, wie Leitmotive Gold, Macht, Verträge und Liebesverzicht musikalisch miteinander verknüpfen.", sources: [["BBC Music Magazine: Werkführer", "https://www.classical-music.com/features/works/guide-wagners-das-rheingold"], ["PBS: Musik und Leitmotive", "https://www.pbs.org/wnet/gperf/gp-at-the-met-wagners-ring-cycle-das-rheingold-program-note/1404/"]] },
];

const videos: Record<string, { id: string; label: string }> = {
  "Moses und Aron": { id: "L_gpwQAoy2g", label: "Moses und Aron – Hörprobe" },
  "If I do not return": { id: "pA1SZOWUoSU", label: "Hania Rani – Hörprobe" },
  "Doctor Atomic": { id: "DyFVCP_qRdI", label: "Doctor Atomic – Hörprobe" },
  "Angels in America": { id: "gv1YVgiGtPE", label: "Angels in America – Hörprobe" },
  "Rachmaninow – Die drei Opern": { id: "6fRHpMKetFo", label: "Rachmaninow: Aleko – Hörprobe" },
  "Das Rheingold": { id: "gVUanA7g-Vs", label: "Das Rheingold – Hörprobe" },
};

const restaurants = {
  basel: [
    ["Restaurant Kunsthalle", "https://www.restaurant-kunsthalle.ch/restaurants/"],
    ["Restaurant Besenstiel", "https://www.besenstiel.ch/"],
  ],
  zurich: [
    ["Lulu", "https://www.lulu-zh.ch/"],
    ["Brasserie Schiller", "https://www.brasserie-schiller.ch/homepage/restaurant/"],
    ["Rosaly’s", "https://www.rosalys.ch/"],
  ],
  winterthur: [
    ["Brasserie Les Coulisses", "https://theater.winterthur.ch/haus/les-coulisses/bar-brasserie-cafe.html"],
  ],
} as const;

const restaurantsFor = (place: string) => place.includes("Winterthur")
  ? restaurants.winterthur
  : place.includes("Zürich")
    ? restaurants.zurich
    : restaurants.basel;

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
          <span className="insta-icon">✦</span>
          <span><b>Open first.</b><small>Nicht spicken. Einfach öffnen.</small></span>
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
            <div className="opera-entry" key={opera.title}>
              <button className={selected === opera.title ? "opera active" : "opera"} aria-expanded={selected === opera.title} onClick={() => setSelected(selected === opera.title ? null : opera.title)}>
                <span className="num">0{index + 1}</span><span className="opera-copy"><b>{opera.title}</b><small>{opera.vibe}</small><small className="place">⌖ {opera.place}</small></span><span className="tag">{opera.tag}</span><span className="pick">{selected === opera.title ? "−" : "+"}</span>
              </button>
              {selected === opera.title && <div className="opera-details">
                <p className="facts">{opera.facts}</p>
                <div className="detail-grid"><div><span>WORUM GEHT’S?</span><p>{opera.story}</p></div><div><span>WIE KLINGT’S?</span><p>{opera.sound}</p></div><div><span>PASST ZU DIR, WENN …</span><p>{opera.fit}</p></div></div>
                {opera.note && <p className="context-note"><b>Gut zu wissen:</b> {opera.note}</p>}
                {videos[opera.title] && <div className="video-sample">
                  <div className="video-heading"><span>HÖRPROBE</span><p>Ton an. Kurz eintauchen. Dann weiterentscheiden.</p></div>
                  <div className="video-frame">
                    <iframe src={`https://www.youtube-nocookie.com/embed/${videos[opera.title].id}?rel=0`} title={videos[opera.title].label} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
                  </div>
                </div>}
                <div className="restaurant-row">
                  <span>ABENDESSEN IN DER NÄHE</span>
                  <div className="restaurant-links">
                    {restaurantsFor(opera.place).map(([name, url]) => <a href={url} target="_blank" rel="noreferrer" key={url}>{name}<i>↗</i></a>)}
                  </div>
                </div>
                <div className="source-row"><span>Weiterlesen:</span><a href={opera.url} target="_blank" rel="noreferrer">Produktion ↗</a>{opera.sources.map(([label, url]) => <a href={url} target="_blank" rel="noreferrer" key={url}>{label} ↗</a>)}</div>
              </div>}
            </div>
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
