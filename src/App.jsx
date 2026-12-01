import React, { useEffect, useRef, useState } from "react";
import content from "./content.json";

/* واجهة الموقع بلغتين. كل المحتوى في content.json */
const UI = {
  ar: {
    nav: [["leadership", "القيادة"], ["stage", "على المنصة"], ["pr", "التواصل"], ["writing", "الكتابة"], ["media", "الإعلام"], ["certs", "الشهادات"], ["contact", "تواصل"]],
    other: "EN", pdf: "تحميل الملف PDF",
    hello: "أهلًا", welcome: "بين أيديكم ملف أعمالي: مختارات من التجارب والمشاريع التي أعتز بها",
    strengths: "أبرز نقاط قوتي المهنية", strengthsSub: "مهارات صقلتها التجارب الميدانية والعمل مع فرق وجهات مختلفة", tools: "الأدوات",
    sections: {
      leadership: ["٠١", "القيادة في الميدان", "تحويل الأفكار إلى خطوات منظمة، وقيادة الفرق، وصناعة تجارب ذات أثر"],
      stage: ["٠٢", "على المنصة", "الإلقاء وتقديم الحفلات والمؤتمرات وتمثيل الجامعة"],
      pr: ["٠٣", "قوة التواصل", "بناء العلاقات، وصناعة الفرص، والتواصل بهدف وأثر"],
      writing: ["٠٤", "بين السطور", "كتابة السيناريو والكتابة المؤسسية"],
      media: ["٠٥", "خلف الإطار", "توثيق القصص، وصناعة التجارب البصرية، والتواصل من خلال الإعلام"],
      certs: ["٠٦", "الشهادات والتقديرات", "اعتمادات مهنية وتقديرات أعتز بها"],
    },
    overview: "نبذة عن التجربة", resp: "أبرز المهام", results: "النتائج", stages: "مراحل التجربة",
    areas: "مجالات العمل", mediaFlow: "مراحل العمل الإعلامي",
    contact: { email: "البريد الإلكتروني", whatsapp: "واتساب", links: "جميع الروابط" }, contactTitle: "للتواصل",
    rights: "© جميع الحقوق محفوظة لفرح جوهر", full: "ملء الشاشة", open: "فتح في صفحة جديدة", close: "إغلاق",
  },
  en: {
    nav: [["leadership", "Leadership"], ["stage", "On Stage"], ["pr", "Connection"], ["writing", "Writing"], ["media", "Media"], ["certs", "Honors"], ["contact", "Contact"]],
    other: "عربي", pdf: "Download PDF",
    hello: "Welcome", welcome: "A selection of the experiences and projects I am proud of",
    strengths: "Key Professional Strengths", strengthsSub: "Skills sharpened through field experience and work with diverse teams and organizations", tools: "Tools",
    sections: {
      leadership: ["01", "Leadership in Action", "Turning ideas into organized steps, leading teams, and creating impactful experiences"],
      stage: ["02", "On Stage", "Public speaking, hosting ceremonies and conferences, representing the university"],
      pr: ["03", "The Power of Connection", "Building relationships, creating opportunities, communicating with purpose"],
      writing: ["04", "Between the Lines", "Screenwriting and institutional writing"],
      media: ["05", "Behind the Frame", "Documenting stories, crafting visual experiences, communicating through media"],
      certs: ["06", "Certificates & Honors", "Professional credentials and recognitions"],
    },
    overview: "Overview", resp: "Key Responsibilities", results: "Results", stages: "Stages",
    areas: "Areas of Work", mediaFlow: "Media Workflow",
    contact: { email: "Email", whatsapp: "WhatsApp", links: "All links" }, contactTitle: "Contact",
    rights: "© All rights reserved, Farah Jowhar", full: "Full screen", open: "Open in new tab", close: "Close",
  },
};


/* نوع الرابط: فيديو مباشر، ملف درايف، تغريدة إكس، أو مجلد يفتح خارج الموقع */
const kindOf = (url, grid) =>
  grid ? "folder"
  : /\.(jpe?g|png|webp)$/.test(url) ? "image"
  : url.endsWith(".mp4") ? "video"
  : /drive\.google\.com\/file\/d\//.test(url) ? "drive"
  : /(x|twitter)\.com\/[^/]+\/status\//.test(url) ? "x"
  : "external";
const driveId = (url) => (url.match(/\/d\/([\w-]+)/) || [])[1];

function Player({ item, onClose, t }) {
  const box = useRef(null);
  const kind = kindOf(item.url);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    if (kind === "x") {
      const load = () => window.twttr?.widgets?.load(box.current);
      if (window.twttr?.widgets) load();
      else if (!document.getElementById("x-widgets")) {
        const sc = document.createElement("script");
        sc.id = "x-widgets"; sc.async = true; sc.src = "https://platform.twitter.com/widgets.js"; sc.onload = load;
        document.body.appendChild(sc);
      }
    }
    return () => { removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [item]);
  const full = () => box.current?.querySelector("video,iframe")?.requestFullscreen?.().catch(() => {});
  return (
    <div className="player" role="dialog" aria-modal="true" aria-label={item.label} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="pbar">
        <b>{item.label}</b>
        <div>
          {kind !== "x" && <button className="btn ghost" onClick={full}>{t.full}</button>}
          <a className="btn ghost" href={item.url} target="_blank" rel="noopener noreferrer">{t.open}</a>
          <button className="btn" onClick={onClose} autoFocus>{t.close} ✕</button>
        </div>
      </div>
      <div className={`pbox ${kind}`} ref={box}>
        {kind === "video" && <video src={item.url} poster={item.poster} controls autoPlay playsInline />}
        {kind === "drive" && <iframe src={`https://drive.google.com/file/d/${driveId(item.url)}/preview`} allow="autoplay; fullscreen" allowFullScreen title={item.label} />}
        {kind === "x" && (
          <blockquote className="twitter-tweet" data-theme="dark" data-dnt="true" data-align="center">
            <a href={item.url.replace("x.com", "twitter.com")}>{item.label}</a>
          </blockquote>
        )}
      </div>
    </div>
  );
}


/* مربعات الفيديو الظاهرة داخل التجربة */
function useXWidgets(ref, deps) {
  useEffect(() => {
    if (!ref.current?.querySelector(".twitter-tweet")) return;
    const load = () => window.twttr?.widgets?.load(ref.current);
    if (window.twttr?.widgets) { load(); return; }
    let sc = document.getElementById("x-widgets");
    if (!sc) {
      sc = document.createElement("script");
      sc.id = "x-widgets"; sc.async = true; sc.src = "https://platform.twitter.com/widgets.js";
      document.body.appendChild(sc);
    }
    sc.addEventListener("load", load);
    return () => sc.removeEventListener("load", load);
  }, deps);
}

function MediaGrid({ links, lang }) {
  const ref = useRef(null);
  const [zoom, setZoom] = useState(null);
  useEffect(() => {
    if (!zoom) return;
    const k = (e) => e.key === "Escape" && setZoom(null);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [zoom]);
  const playable = links.filter((l) => kindOf(l.url, l.grid) !== "external");
  useXWidgets(ref, [lang, links]);
  if (!playable.length) return null;
  return (
    <div className={`mgrid n${playable.length} ${playable.every((l) => kindOf(l.url, l.grid) === "image") ? (playable.some((l) => l.url.includes("national-day")) ? "portrait" : "imgs") : playable.some((l) => kindOf(l.url) === "image") ? "mixed" : ""}`} ref={ref}>
      {playable.map((l) => {
        const k = kindOf(l.url, l.grid);
        const fid = (l.url.match(/folders\/([\w-]+)/) || [])[1];
        return (
          <figure key={l.url} className={`mcard ${k}`}>
            {k === "image" && <button className="imgbtn" onClick={() => setZoom(l)} aria-label={l.label}><img src={l.url} alt={l.label} loading="lazy" /></button>}
            {k === "video" && <video src={l.url} poster={l.poster} controls playsInline preload="metadata" />}
            {k === "drive" && <iframe src={`https://drive.google.com/file/d/${driveId(l.url)}/preview`} allow="autoplay; fullscreen" allowFullScreen loading="lazy" title={l.label} />}
            {k === "folder" && <iframe className="fgrid" src={`https://drive.google.com/embeddedfolderview?id=${fid}#grid`} loading="lazy" title={l.label} />}
            {k === "x" && (
              <blockquote className="twitter-tweet" data-theme="dark" data-dnt="true" data-align="center" data-conversation="none">
                <a href={l.url.replace("x.com", "twitter.com")}>{l.label}</a>
              </blockquote>
            )}
            <figcaption>{l.label}{k === "folder" && <a href={l.url} target="_blank" rel="noopener noreferrer"> ↗</a>}</figcaption>
          </figure>
        );
      })}
      {zoom && (
        <div className="player" role="dialog" aria-modal="true" aria-label={zoom.label} onClick={() => setZoom(null)}>
          <div className="pbar"><b>{zoom.label}</b><div><button className="btn" onClick={() => setZoom(null)} autoFocus>✕</button></div></div>
          <div className="pbox"><img src={zoom.url} alt={zoom.label} className="zimg" /></div>
        </div>
      )}
    </div>
  );
}

function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!("IntersectionObserver" in window)) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`rv ${on ? "on" : ""} ${className}`} {...rest}>{children}</Tag>;
}

const Divider = ({ id, s }) => (
  <Reveal as="header" className="divider" id={id}>
    <b>{s[0]}</b><h2>{s[1]}</h2><p>{s[2]}</p>
  </Reveal>
);

function Experience({ e, t, play }) {
  const arrow = t === UI.ar ? "←" : "→";
  return (
    <Reveal as="article" className="exp">
      <div className="head">
        {e.img && <img className="lg" src={`logos/${e.img}`} alt="" loading="lazy" />}
        <div><h3>{e.title}</h3><p>{e.tagline}</p></div>
      </div>
      <dl className="meta">{e.meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <MediaGrid links={e.links} lang={t === UI.ar ? "ar" : "en"} />
      <div className="cols">
        <div>
          <p className="lbl">{t.overview}</p>
          <p className="txt">{e.brief}</p>
          {e.links.some((l) => kindOf(l.url, l.grid) === "external") && (
            <div className="vlinks">{e.links.filter((l) => kindOf(l.url, l.grid) === "external").map((l) =>
              <a key={l.url} className="ext" href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a>)}</div>
          )}
          {e.res && (<><p className="lbl">{t.results}</p><div className="res">{e.res.map((r, i) => <span key={i} dangerouslySetInnerHTML={{ __html: r }} />)}</div></>)}
          {e.flow && (
            <><p className="lbl">{e.flow_label || t.stages}</p>
              <div className="flow">{e.flow.map((f, i) => <React.Fragment key={i}>{i > 0 && <i>{arrow}</i>}<span>{f}</span></React.Fragment>)}</div></>
          )}
        </div>
        <div>
          <p className="lbl">{e.resp_label || t.resp}</p>
          <ul className="dots">{e.resp.map((r, i) => <li key={i}>{r}</li>)}</ul>
        </div>
      </div>
      {e.quote && <p className="q">{e.quote}</p>}
    </Reveal>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("lang") || "ar"; } catch { return "ar"; }
  });
  const c = content[lang];
  const [playing, setPlaying] = useState(null);
  const t = UI[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar" ? "فرح جوهر | ملف أعمال" : "Farah Jowhar | Portfolio";
    try { localStorage.setItem("lang", lang); } catch {}
  }, [lang]);

  const bar = useRef(null);
  useEffect(() => {
    const f = () => {
      const h = document.documentElement;
      if (bar.current) bar.current.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`;
    };
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  return (
    <div className={`app ${lang}`}>
      <nav className="top">
        <a className="mast" href="#top">{c.name}</a>
        <div className="links">{t.nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</div>
        <div className="actions">
          <a className="btn ghost" href={c.pdf} download>{t.pdf}</a>
          <button className="btn" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>{t.other}</button>
        </div>
        <span className="progress" ref={bar} />
      </nav>

      <header className="hero" id="top">
        <p className="kicker">{c.kicker}</p>
        <h1>{c.name}</h1>
        <p className="star">{c.star}</p>
        <div className="portrait"><img src="photo.png" alt={c.name} /></div>
        <div className="domains">{c.domains.map((d) => <span key={d}>{d}</span>)}</div>
      </header>

      <main className="wrap">
        <Reveal className="welcome"><h2>{t.hello}</h2><p>{t.welcome}</p></Reveal>

        <Reveal className="about">{c.about.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</Reveal>

        <Reveal className="edu">
          <img src="logos/kau.png" alt="" />
          <div className="em"><h3>{c.edu.degree}</h3><p>{c.edu.school}</p></div>
          <div className="ef"><div><span>{c.edu.gpaL}</span><b>{c.edu.gpa}</b></div><div><span>{c.edu.gradL}</span><b>{c.edu.grad}</b></div></div>
        </Reveal>
        <p className="journey">{c.journey}</p>

        <Reveal className="strengths">
          <h2>{t.strengths}</h2><p className="sub">{t.strengthsSub}</p>
          <div className="sgrid">{c.strengths.map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}</div>
          <div className="tools"><em>{t.tools}:</em>{c.tools.map((x) => <span key={x}>{x}</span>)}</div>
        </Reveal>

        <Divider id="leadership" s={t.sections.leadership} />
        {c.leadership.map((e) => <Experience key={e.title} e={e} t={t} />)}

        <Divider id="stage" s={t.sections.stage} />
        <Reveal className="stage">
          {c.stage.map((s) => (
            <div className="st" key={s.title}>
              <h4>{s.title}{s.badge && <span className="badge">{s.badge}</span>}</h4>
              <p className="where">{s.where}</p><p>{s.text}</p>
              {s.media && <MediaGrid links={s.media} lang={lang} />}
            </div>
          ))}
        </Reveal>

        <Divider id="pr" s={t.sections.pr} />
        {c.pr.map((e) => <Experience key={e.title} e={e} t={t} />)}

        <Divider id="writing" s={t.sections.writing} />
        {c.writing.map((e) => <Experience key={e.title} e={e} t={t} />)}

        <Divider id="media" s={t.sections.media} />
        <Reveal className="exp">
          <p className="lbl">{t.areas}</p>
          <div className="areas">{c.areas.map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}</div>
          <p className="lbl">{t.mediaFlow}</p>
          <div className="flow">{c.mediaFlow.map((f, i) => <React.Fragment key={i}>{i > 0 && <i>{lang === "ar" ? "←" : "→"}</i>}<span>{f}</span></React.Fragment>)}</div>
        </Reveal>

        <Divider id="certs" s={t.sections.certs} />
        <Reveal className="certs">{c.certs.map(([a, b, d]) => <div key={a}><b>{a}</b><span>{b}</span><p>{d}</p></div>)}</Reveal>
      </main>

      <footer className="end" id="contact">
        <h2>{c.closing[0]}</h2>
        <p>{c.closing[1]}</p>
        <div className="contact">
          <h3>{t.contactTitle}</h3>
          {content.contact.map(([k, v, href]) => (
            <a key={k} href={href} target="_blank" rel="noopener noreferrer"><span>{t.contact[k]}</span><b dir="ltr">{v}</b></a>
          ))}
        </div>
        <a className="btn ghost big" href={c.pdf} download>{t.pdf}</a>
        <p className="rights">{t.rights}</p>
      </footer>
    </div>
  );
}
