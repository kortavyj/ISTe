import { Link } from "react-router-dom";
import founderPhoto from "../assets/history/evgeniy_kortavyj.webp";
import "./LeadershipDirectory.css";

const TEXT = {
  uk: {
    eyebrow: "ЛЮДИ ЗА ПРОЄКТОМ",
    title: "Керівництво ISTe",
    description: "Два напрями однієї організації: технології та розвиток ігрової команди.",
    founder: "Засновник · Технології та маркетинг",
    curator: "Співзасновник · Ігровий напрям",
    read: "Читати біографію",
    current: "Поточна сторінка",
  },
  ru: {
    eyebrow: "ЛЮДИ ЗА ПРОЕКТОМ",
    title: "Руководство ISTe",
    description: "Два направления одной организации: технологии и развитие игровой команды.",
    founder: "Основатель · Технологии и маркетинг",
    curator: "Сооснователь · Игровое направление",
    read: "Читать биографию",
    current: "Текущая страница",
  },
  en: {
    eyebrow: "THE PEOPLE BEHIND ISTe",
    title: "ISTe leadership",
    description: "Two sides of one organization: technology and competitive team development.",
    founder: "Founder · Technology and marketing",
    curator: "Co-founder · Competitive division",
    read: "Read biography",
    current: "Current profile",
  },
};

const PROFILES = [
  { slug: "kortavyj", path: "/history", name: "Лапін Євгеній Олександрович", nickname: "KORTAVYJ", image: founderPhoto },
  { slug: "pasha", path: "/history/pasha-bas", name: "Бас Паша", nickname: "PASHA BAS", image: "/images/pasha-bas.webp" },
];

export default function LeadershipDirectory({ language = "uk", current }) {
  const copy = TEXT[language] || TEXT.uk;

  return (
    <section className="leadership-directory" aria-labelledby="iste-leadership-heading">
      <div className="leadership-directory__intro">
        <span className="leadership-directory__eyebrow">{copy.eyebrow}</span>
        <h2 id="iste-leadership-heading">{copy.title}</h2>
        <p>{copy.description}</p>
      </div>
      <div className="leadership-directory__grid">
        {PROFILES.map((person, index) => (
          <Link
            className={"leadership-person" + (current === person.slug ? " leadership-person--current" : "")}
            to={person.path}
            key={person.slug}
            aria-current={current === person.slug ? "page" : undefined}
          >
            <div className={"leadership-person__art" + (!person.image ? " leadership-person__art--monogram" : "")}>
              {person.image
                ? <img src={person.image} alt="" loading="lazy" />
                : <span aria-hidden="true">PB<span className="leadership-person__art-mark">.</span></span>}
              <span className="leadership-person__index">0{index + 1}</span>
            </div>
            <div className="leadership-person__content">
              <span className="leadership-person__nickname">{person.nickname}</span>
              <strong>{person.name}</strong>
              <span className="leadership-person__role">{person.slug === "kortavyj" ? copy.founder : copy.curator}</span>
              <span className="leadership-person__read">
                {current === person.slug ? copy.current : copy.read}
                <span aria-hidden="true">↗</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
