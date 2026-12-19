import { Link } from "react-router-dom";

import { useLanguage } from "../i18n/LanguageContext.jsx";
import founderPhoto from "../assets/history/evgeniy_kortavyj.webp";

import "./History.css";

const COPY = {
  uk: {
    breadcrumb: "Команда та керівництво",
    label: "БІОГРАФІЧНА ДОВІДКА / ISTe",
    name: "Євгеній «Kortavyj»",
    role: "Засновник і власник ISTe",
    introduction: "Євгеній, відомий в інтернеті як Kortavyj, — засновник і власник ISTe. Його проєкт поєднує кіберспорт, ігрову спільноту, стримінг, музику та створення контенту.",
    contents: "Зміст",
    infobox: "Основні відомості",
    portrait: "Євгеній Kortavyj, засновник ISTe",
    portraitCaption: "Євгеній «Kortavyj»",
    details: [
      ["Ім’я", "Євгеній"],
      ["Відомий як", "Kortavyj"],
      ["Роль", "Засновник і власник ISTe"],
      ["Місто", "Дніпро, Україна"],
      ["Напрями", "Кіберспорт, стримінг, музика, медіа"],
    ],
    sections: [
      {
        id: "biography",
        number: "01",
        heading: "Біографічні відомості",
        paragraphs: [
          "Євгеній живе у Дніпрі, Україна. Інтерес до змагальних ігор, стримінгу, музики та створення контенту поступово привів його до ідеї власного кіберспортивного проєкту.",
          "Під ніком Kortavyj він розвиває свою медійну діяльність і працює над ISTe як окремим проєктом із впізнаваним стилем та власною спільнотою.",
        ],
      },
      {
        id: "iste",
        number: "02",
        heading: "Заснування та розвиток ISTe",
        paragraphs: [
          "ISTe виникла з прагнення створити не лише склад для змагань, а й простір, який об’єднує гравців, глядачів та авторів контенту.",
          "Євгеній бере участь у розвитку проєкту, формуванні команди, підготовці новин, турнірів та медійних матеріалів. ISTe має власний сайт, команду та офіційні канали зв’язку.",
        ],
      },
      {
        id: "activity",
        number: "03",
        heading: "Діяльність",
        paragraphs: [
          "Основні напрями його роботи в ISTe — організація командних процесів, розвиток спільноти та медіа, підготовка інформаційних матеріалів і підтримка кіберспортивних ініціатив.",
          "Поза роботою над командою Євгеній також займається стримінгом, музикою та створенням контенту.",
        ],
      },
      {
        id: "vision",
        number: "04",
        heading: "Бачення проєкту",
        paragraphs: [
          "Мета засновника — розвивати ISTe як кіберспортивну спільноту, де гравці можуть вдосконалюватися, знаходити команду, брати участь у змаганнях і створювати спільну історію.",
        ],
      },
    ],
    linksHeading: "Пов’язані матеріали",
    related: [
      { label: "Команда ISTe", to: "/team", detail: "Основний та академічний склади" },
      { label: "Новини ISTe", to: "/news", detail: "Події та результати команди" },
      { label: "Партнери ISTe", to: "/partners", detail: "Офіційні співпраці" },
    ],
    sourceTitle: "Про джерело",
    sourceText: "Цю біографічну довідку підготовлено на основі офіційних матеріалів ISTe. Вона не є незалежною енциклопедичною статтею.",
    contact: "Зв’язатися з ISTe",
  },
  ru: {
    breadcrumb: "Команда и руководство",
    label: "БИОГРАФИЧЕСКАЯ СПРАВКА / ISTe",
    name: "Евгений «Kortavyj»",
    role: "Основатель и владелец ISTe",
    introduction: "Евгений, известный в интернете как Kortavyj, — основатель и владелец ISTe. Его проект объединяет киберспорт, игровое сообщество, стриминг, музыку и создание контента.",
    contents: "Содержание",
    infobox: "Основные сведения",
    portrait: "Евгений Kortavyj, основатель ISTe",
    portraitCaption: "Евгений «Kortavyj»",
    details: [
      ["Имя", "Евгений"],
      ["Известен как", "Kortavyj"],
      ["Роль", "Основатель и владелец ISTe"],
      ["Город", "Днепр, Украина"],
      ["Направления", "Киберспорт, стриминг, музыка, медиа"],
    ],
    sections: [
      {
        id: "biography",
        number: "01",
        heading: "Биографические сведения",
        paragraphs: [
          "Евгений живёт в Днепре, Украина. Интерес к соревновательным играм, стримингу, музыке и созданию контента постепенно привёл его к идее собственного киберспортивного проекта.",
          "Под ником Kortavyj он развивает медийную деятельность и работает над ISTe как самостоятельным проектом с узнаваемым стилем и собственным сообществом.",
        ],
      },
      {
        id: "iste",
        number: "02",
        heading: "Основание и развитие ISTe",
        paragraphs: [
          "ISTe появилась из желания создать не только состав для соревнований, но и пространство, объединяющее игроков, зрителей и авторов контента.",
          "Евгений участвует в развитии проекта, формировании команды, подготовке новостей, турниров и медиаматериалов. У ISTe есть собственный сайт, команда и официальные каналы связи.",
        ],
      },
      {
        id: "activity",
        number: "03",
        heading: "Деятельность",
        paragraphs: [
          "Основные направления его работы в ISTe — организация командных процессов, развитие сообщества и медиа, подготовка информационных материалов и поддержка киберспортивных инициатив.",
          "Помимо работы над командой, Евгений также занимается стримингом, музыкой и созданием контента.",
        ],
      },
      {
        id: "vision",
        number: "04",
        heading: "Взгляд на развитие проекта",
        paragraphs: [
          "Цель основателя — развивать ISTe как киберспортивное сообщество, в котором игроки могут совершенствоваться, находить команду, участвовать в соревнованиях и создавать общую историю.",
        ],
      },
    ],
    linksHeading: "Связанные материалы",
    related: [
      { label: "Команда ISTe", to: "/team", detail: "Основной и академический составы" },
      { label: "Новости ISTe", to: "/news", detail: "События и результаты команды" },
      { label: "Партнёры ISTe", to: "/partners", detail: "Официальное сотрудничество" },
    ],
    sourceTitle: "Об источнике",
    sourceText: "Эта биографическая справка подготовлена на основе официальных материалов ISTe. Она не является независимой энциклопедической статьёй.",
    contact: "Связаться с ISTe",
  },
  en: {
    breadcrumb: "Team and leadership",
    label: "BIOGRAPHICAL PROFILE / ISTe",
    name: "Yevhenii “Kortavyj”",
    role: "Founder and owner of ISTe",
    introduction: "Yevhenii, known online as Kortavyj, is the founder and owner of ISTe. His project brings together esports, a gaming community, streaming, music and content creation.",
    contents: "Contents",
    infobox: "At a glance",
    portrait: "Yevhenii Kortavyj, founder of ISTe",
    portraitCaption: "Yevhenii “Kortavyj”",
    details: [
      ["Name", "Yevhenii"],
      ["Known as", "Kortavyj"],
      ["Role", "Founder and owner of ISTe"],
      ["City", "Dnipro, Ukraine"],
      ["Focus", "Esports, streaming, music, media"],
    ],
    sections: [
      {
        id: "biography",
        number: "01",
        heading: "Background",
        paragraphs: [
          "Yevhenii lives in Dnipro, Ukraine. His interest in competitive games, streaming, music and content creation gradually led him to establish his own esports project.",
          "Under the name Kortavyj, he develops his media activities and works on ISTe as an independent project with a recognizable visual identity and community.",
        ],
      },
      {
        id: "iste",
        number: "02",
        heading: "Founding and developing ISTe",
        paragraphs: [
          "ISTe grew from an ambition to create more than a competitive roster: a space bringing together players, viewers and content creators.",
          "Yevhenii works on the project's development, team building, news, tournaments and media content. ISTe has its own website, team and official communication channels.",
        ],
      },
      {
        id: "activity",
        number: "03",
        heading: "Activities",
        paragraphs: [
          "His work at ISTe focuses on team operations, community and media development, preparing updates and supporting esports initiatives.",
          "Alongside his work on the team, Yevhenii is also involved in streaming, music and content creation.",
        ],
      },
      {
        id: "vision",
        number: "04",
        heading: "Vision",
        paragraphs: [
          "The founder aims to grow ISTe into an esports community where players can improve, find teammates, compete and build a shared history.",
        ],
      },
    ],
    linksHeading: "Related pages",
    related: [
      { label: "ISTe team", to: "/team", detail: "Main and academy rosters" },
      { label: "ISTe news", to: "/news", detail: "Team news and results" },
      { label: "ISTe partners", to: "/partners", detail: "Official collaborations" },
    ],
    sourceTitle: "Source note",
    sourceText: "This biographical profile is based on ISTe's own official materials. It is not an independently sourced encyclopedia article.",
    contact: "Contact ISTe",
  },
};

export default function History() {
  const { language } = useLanguage();
  const copy = COPY[language] || COPY.uk;

  return (
    <main className="history-page">
      <div className="history-article">
        <header className="history-article__header">
          <div className="history-article__breadcrumb">
            <Link to="/team">ISTe</Link>
            <span aria-hidden="true">/</span>
            <span>{copy.breadcrumb}</span>
          </div>
          <div className="history-article__kicker">
            <span className="history-article__kicker-dot" aria-hidden="true" />
            {copy.label}
          </div>
          <h1>{copy.name}</h1>
          <p className="history-article__role">{copy.role}</p>
          <div className="history-article__header-rule" aria-hidden="true" />
        </header>

        <div className="history-article__layout">
          <nav className="history-contents" aria-label={copy.contents}>
            <span className="history-contents__label">{copy.contents}</span>
            <ol>
              {copy.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>
                    <span aria-hidden="true">{section.number}</span>
                    {section.heading}
                  </a>
                </li>
              ))}
              <li><a href="#related"><span aria-hidden="true">05</span>{copy.linksHeading}</a></li>
            </ol>
            <div className="history-contents__brand" aria-hidden="true">ISTe<span>.</span></div>
          </nav>

          <article className="history-biography">
            <p className="history-biography__lead">{copy.introduction}</p>
            {copy.sections.map((section) => (
              <section className="history-biography__section" id={section.id} key={section.id} aria-labelledby={`heading-${section.id}`}>
                <div className="history-biography__heading">
                  <span aria-hidden="true">{section.number}</span>
                  <h2 id={`heading-${section.id}`}>{section.heading}</h2>
                </div>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}
            <section className="history-biography__section history-biography__section--related" id="related" aria-labelledby="history-related-heading">
              <div className="history-biography__heading">
                <span aria-hidden="true">05</span>
                <h2 id="history-related-heading">{copy.linksHeading}</h2>
              </div>
              <div className="history-related">
                {copy.related.map((item) => (
                  <Link to={item.to} key={item.to} className="history-related__link">
                    <span><strong>{item.label}</strong><small>{item.detail}</small></span>
                    <span className="history-related__arrow" aria-hidden="true">↗</span>
                  </Link>
                ))}
              </div>
              <div className="history-biography__source">
                <strong>{copy.sourceTitle}</strong>
                <p>{copy.sourceText}</p>
              </div>
            </section>
          </article>

          <aside className="history-infobox" aria-label={copy.infobox}>
            <div className="history-infobox__top">
              <span className="history-infobox__tag">{copy.infobox}</span>
              <span className="history-infobox__verified" aria-label="ISTe">ISTe</span>
            </div>
            <figure>
              <img src={founderPhoto} alt={copy.portrait} width="470" height="570" loading="eager" />
              <figcaption>{copy.portraitCaption}</figcaption>
            </figure>
            <div className="history-infobox__role">{copy.role}</div>
            <dl className="history-infobox__facts">
              {copy.details.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <Link to="/contacts" className="history-infobox__contact">{copy.contact}<span aria-hidden="true">↗</span></Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
