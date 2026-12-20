import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import LeadershipDirectory from "../components/LeadershipDirectory.jsx";

import "./History.css";
import "./CoFounderPasha.css";

const COPY = {
  "uk": {
    "breadcrumb": "Засновники та керівництво",
    "label": "БІОГРАФІЯ СПІВЗАСНОВНИКА / ISTe",
    "name": "Бас Паша",
    "role": "Співзасновник · Куратор ігрового напряму ISTe",
    "lead": "Паша Бас — співзасновник відновленої кіберспортивної організації ISTe та куратор ігрового напряму. Його робота зосереджена на розвитку складу Counter-Strike, командній взаємодії та створенні можливостей для молодих гравців.",
    "timelineTitle": "Шлях у Counter-Strike",
    "timeline": [
      [
        "2014",
        "Перші матчі в комп’ютерному клубі"
      ],
      [
        "2026",
        "Спільне відродження ISTe з Євгенієм"
      ],
      [
        "2026",
        "Перемога ISTe у фіналі ESEA Open10 B"
      ]
    ],
    "contents": "Зміст",
    "infobox": "Коротко про співзасновника",
    "infoboxName": "Бас Паша",
    "noPhoto": "Ілюстративна монограма · фотографія не надана",
    "details": [
      [
        "Ім’я",
        "Бас Паша"
      ],
      [
        "Організація",
        "ISTe / ISTesport"
      ],
      [
        "Посада",
        "Співзасновник"
      ],
      [
        "Напрям",
        "Куратор ігрового відділу"
      ],
      [
        "У Counter-Strike",
        "З 2014 року"
      ],
      [
        "Основний фокус",
        "Гравці, команда, дисципліна"
      ]
    ],
    "sections": [
      {
        "id": "start",
        "number": "01",
        "heading": "Перші кроки у Counter-Strike",
        "paragraphs": [
          "Історія Паші в Counter-Strike розпочалася у 2014 році. Після школи він проводив час у комп’ютерному клубі, де поступово захопився грою, змагальною атмосферою та ідеєю командних виступів.",
          "З часом Counter-Strike став важливою частиною його життя. Він почав уважніше ставитися до командної гри та розуміти, наскільки важливими є довіра між гравцями, дисципліна й спільна мета."
        ]
      },
      {
        "id": "iste",
        "number": "02",
        "heading": "Спільна робота над ISTe",
        "paragraphs": [
          "Ідея долучитися до розвитку власної кіберспортивної організації з’явилася після пропозиції Євгенія Лапіна, засновника ISTe, разом працювати над командним проєктом.",
          "Паша усвідомлював, що його власна мрія досягти найвищого рівня професійного Counter-Strike може залишитися нездійсненою. Проте замість відмови від кіберспорту він вирішив допомагати тим, хто лише починає цей шлях.",
          "У 2026 році Паша приєднався до відродження ISTe як співзасновник і взяв на себе розвиток ігрового напряму. Для нього це стало можливістю підтримувати молодих, талановитих та амбітних гравців, які прагнуть розвиватися у змаганнях."
        ]
      },
      {
        "id": "role",
        "number": "03",
        "heading": "Робота з ігровим складом",
        "paragraphs": [
          "У керівництві ISTe Паша відповідає за ігровий відділ і безпосередньо працює з командним складом. Його завдання — не просто знайти п’ятьох сильних гравців, а сформувати колектив, об’єднаний спільними цілями.",
          "Особливу увагу він приділяє розвитку гравців, командній взаємодії, дисципліні, мотивації та готовності вдосконалюватися після невдач.",
          "Разом із Євгенієм, який займається технічними рішеннями та маркетингом, Паша працює над тим, щоб в ISTe ігрова складова розвивалася системно."
        ]
      },
      {
        "id": "achievements",
        "number": "04",
        "heading": "Турнірні результати та амбіції",
        "paragraphs": [
          "Серед важливих досягнень відродженої ISTe — перемога у фінальній серії ESEA Season 59 Europe Open10 B у 2026 році. Команда завершила протистояння з wczutkaTV з рахунком 3:0.",
          "Для Паші цей результат є не завершенням роботи, а підтвердженням того, що команда має потенціал рухатися вперед. Наступні завдання пов’язані з розвитком складу та виступами на складнішому рівні.",
          "Довгострокова мрія співзасновника — одного дня побачити ISTe на головній сцені Counter-Strike серед учасників Major. Це амбітна ціль організації, а не оголошення про здобуту кваліфікацію."
        ]
      },
      {
        "id": "principles",
        "number": "05",
        "heading": "Принципи та бачення майбутнього",
        "paragraphs": [
          "Паша переконаний, що шлях у кіберспорті не обов’язково має завершуватися особистим виступом на найбільшій сцені. Допомога іншим гравцям у досягненні їхніх цілей може бути не менш значущою.",
          "Для нього ISTe — це не просто назва або тег перед нікнеймом. Це можливість створити середовище, де молоді гравці отримують підтримку, досвід і шанс проявити себе.",
          "Він хоче, щоб ISTe не обмежувалася участю в турнірах, а поступово залишила власний слід в історії Counter-Strike."
        ]
      }
    ],
    "quote": "«Не завжди обов’язково самому стояти на вершині, щоб стати частиною чогось великого. Іноді важливіше допомогти іншим до неї дістатися».",
    "quoteAttribution": "Паша Бас · принцип роботи з командою",
    "related": "Пов’язані сторінки",
    "links": [
      {
        "to": "/history",
        "label": "Лапін Євгеній Олександрович",
        "detail": "Засновник ISTe · Технології та маркетинг"
      },
      {
        "to": "/team",
        "label": "Склад ISTe",
        "detail": "Основна команда й академія"
      },
      {
        "to": "/news",
        "label": "Новини ISTe",
        "detail": "Події та результати матчів"
      }
    ],
    "sourceLabel": "Примітка щодо джерела",
    "sourceText": "Ця біографія підготовлена на основі розповіді Паші Баса, наданої для офіційного сайту ISTe. Особисті мотиви та цілі відображають його власну позицію. Результати ESEA наведено як досягнення команди, а не окремого керівника.",
    "sourceLink": "Переглянути матчі ISTe",
    "returnLabel": "До сторінки засновника",
    "otherPeople": "Керівництво організації"
  },
  "ru": {
    "breadcrumb": "Основатели и руководство",
    "label": "БИОГРАФИЯ СООСНОВАТЕЛЯ / ISTe",
    "name": "Бас Паша",
    "role": "Сооснователь · Куратор игрового направления ISTe",
    "lead": "Паша Бас — сооснователь возрождённой киберспортивной организации ISTe и куратор игрового направления. Его работа сосредоточена на развитии состава Counter-Strike, командном взаимодействии и поддержке молодых игроков.",
    "timelineTitle": "Путь в Counter-Strike",
    "timeline": [
      [
        "2014",
        "Первые матчи в компьютерном клубе"
      ],
      [
        "2026",
        "Совместное возрождение ISTe с Евгением"
      ],
      [
        "2026",
        "Победа ISTe в финале ESEA Open10 B"
      ]
    ],
    "contents": "Содержание",
    "infobox": "Краткие сведения",
    "infoboxName": "Бас Паша",
    "noPhoto": "Символическая монограмма · фотография не предоставлена",
    "details": [
      [
        "Имя",
        "Бас Паша"
      ],
      [
        "Организация",
        "ISTe / ISTesport"
      ],
      [
        "Должность",
        "Сооснователь"
      ],
      [
        "Направление",
        "Куратор игрового отдела"
      ],
      [
        "В Counter-Strike",
        "С 2014 года"
      ],
      [
        "Главное",
        "Игроки, команда, дисциплина"
      ]
    ],
    "sections": [
      {
        "id": "start",
        "number": "01",
        "heading": "Первые шаги в Counter-Strike",
        "paragraphs": [
          "Путь Паши в Counter-Strike начался в 2014 году. После школы он проводил время в компьютерном клубе, где постепенно увлёкся игрой, соревновательной атмосферой и идеей командных выступлений.",
          "Со временем Counter-Strike стал значимой частью его жизни. Он всё больше ценил командную игру, взаимное доверие и общую цель."
        ]
      },
      {
        "id": "iste",
        "number": "02",
        "heading": "Совместная работа над ISTe",
        "paragraphs": [
          "Идея участвовать в развитии киберспортивной организации появилась после предложения Евгения Лапина, основателя ISTe, вместе работать над командным проектом.",
          "Паша понимал, что его собственная мечта выступать на самом высоком профессиональном уровне Counter-Strike может остаться нереализованной. Но вместо отказа от киберспорта он решил помогать молодым игрокам добиваться результатов.",
          "В 2026 году Паша присоединился к возрождению ISTe как сооснователь и взял на себя игровое направление. Так появилась возможность поддерживать талантливых и амбициозных игроков."
        ]
      },
      {
        "id": "role",
        "number": "03",
        "heading": "Работа с игровым составом",
        "paragraphs": [
          "В руководстве ISTe Паша курирует игровой отдел и напрямую работает с составом. Для него важно не просто найти пятерых сильных игроков, а сформировать коллектив с общей целью.",
          "Особое внимание он уделяет развитию игроков, взаимодействию, дисциплине, мотивации и работе над ошибками.",
          "Вместе с Евгением, который отвечает за технические решения и маркетинг, Паша развивает игровую составляющую ISTe."
        ]
      },
      {
        "id": "achievements",
        "number": "04",
        "heading": "Достижения и амбиции",
        "paragraphs": [
          "В числе значимых достижений возрождённой ISTe — победа в финале ESEA Season 59 Europe Open10 B в 2026 году. Серия против wczutkaTV завершилась со счётом 3:0.",
          "Этот результат Паша считает отправной точкой для дальнейшей работы. Команда намерена развиваться, повышать уровень игры и выступать в более сложных соревнованиях.",
          "Долгосрочная мечта сооснователя — однажды увидеть ISTe среди участников Major на главной сцене Counter-Strike. Это цель на будущее, а не достигнутая квалификация."
        ]
      },
      {
        "id": "principles",
        "number": "05",
        "heading": "Принципы и взгляд в будущее",
        "paragraphs": [
          "Паша считает, что не обязательно самому выйти на главную сцену, чтобы стать частью большой истории. Помощь другим на пути к их целям может значить не меньше.",
          "Для него ISTe — не просто название или тег перед ником, а среда, где молодые игроки могут получать поддержку и опыт.",
          "Он хочет, чтобы ISTe не просто участвовала в турнирах, а со временем оставила собственный след в истории Counter-Strike."
        ]
      }
    ],
    "quote": "«Не всегда нужно самому стоять на вершине, чтобы стать частью чего-то великого. Иногда важнее помочь другим туда добраться».",
    "quoteAttribution": "Паша Бас · принцип работы с командой",
    "related": "Связанные страницы",
    "links": [
      {
        "to": "/history",
        "label": "Лапин Евгений Александрович",
        "detail": "Основатель ISTe · Технологии и маркетинг"
      },
      {
        "to": "/team",
        "label": "Состав ISTe",
        "detail": "Основная команда и академия"
      },
      {
        "to": "/news",
        "label": "Новости ISTe",
        "detail": "События и результаты матчей"
      }
    ],
    "sourceLabel": "О происхождении информации",
    "sourceText": "Биография подготовлена по рассказу Паши Баса для официального сайта ISTe. Личные мотивы и цели отражают его позицию. Результат ESEA указан как достижение команды, а не отдельного руководителя.",
    "sourceLink": "Посмотреть матчи ISTe",
    "returnLabel": "К странице основателя",
    "otherPeople": "Руководство организации"
  },
  "en": {
    "breadcrumb": "Founders and leadership",
    "label": "CO-FOUNDER PROFILE / ISTe",
    "name": "Pasha Bas",
    "role": "Co-founder · ISTe competitive division lead",
    "lead": "Pasha Bas is a co-founder of the revived ISTe esports organization and oversees its competitive division. His work focuses on developing the Counter-Strike roster, building teamwork and creating opportunities for young players.",
    "timelineTitle": "His path in Counter-Strike",
    "timeline": [
      [
        "2014",
        "First games at a local gaming club"
      ],
      [
        "2026",
        "Rebuilding ISTe with Yevhenii"
      ],
      [
        "2026",
        "ISTe wins the ESEA Open10 B final"
      ]
    ],
    "contents": "Contents",
    "infobox": "Profile at a glance",
    "infoboxName": "Pasha Bas",
    "noPhoto": "Illustrative monogram · no photograph provided",
    "details": [
      [
        "Name",
        "Pasha Bas"
      ],
      [
        "Organization",
        "ISTe / ISTesport"
      ],
      [
        "Position",
        "Co-founder"
      ],
      [
        "Division",
        "Competitive team lead"
      ],
      [
        "In Counter-Strike",
        "Since 2014"
      ],
      [
        "Focus",
        "Players, teamwork, discipline"
      ]
    ],
    "sections": [
      {
        "id": "start",
        "number": "01",
        "heading": "Discovering Counter-Strike",
        "paragraphs": [
          "Pasha's journey in Counter-Strike began in 2014. After school, he spent time at a gaming club, gradually becoming interested in competitive play and the idea of competing as a team.",
          "Counter-Strike grew into an important part of his life. He came to value the trust, discipline and shared ambition involved in playing together."
        ]
      },
      {
        "id": "iste",
        "number": "02",
        "heading": "Joining the ISTe project",
        "paragraphs": [
          "The idea of helping build an esports organization came when ISTe founder Yevhenii Lapin invited Pasha to work with him on the team project.",
          "Pasha felt that his own dream of reaching the highest level of professional Counter-Strike might remain unrealized. Rather than walk away from esports, he wanted to help young players reach milestones he once hoped to achieve himself.",
          "In 2026, he became a co-founder of the revived ISTe project and took responsibility for the competitive division, supporting ambitious and talented players."
        ]
      },
      {
        "id": "role",
        "number": "03",
        "heading": "Leading the competitive roster",
        "paragraphs": [
          "At ISTe, Pasha oversees the competitive team and works directly with the roster. He wants to build more than a group of five skilled players: a cohesive team driven by a shared purpose.",
          "He emphasizes player development, discipline, motivation, teamwork and learning from difficult matches.",
          "Alongside Yevhenii, who oversees technology and marketing, Pasha works to develop ISTe's competitive operations."
        ]
      },
      {
        "id": "achievements",
        "number": "04",
        "heading": "Achievements and ambitions",
        "paragraphs": [
          "A major milestone for the revived ISTe was winning the ESEA Season 59 Europe Open10 B final in 2026, defeating wczutkaTV 3–0.",
          "Pasha views this result as a starting point, with the team looking to keep improving and compete at a higher level.",
          "His long-term aspiration is to see ISTe on Counter-Strike's biggest stage, competing at a Major. This is a future ambition, not a claim that the team has already qualified."
        ]
      },
      {
        "id": "principles",
        "number": "05",
        "heading": "Principles and future vision",
        "paragraphs": [
          "Pasha believes that being part of something significant does not always mean reaching the top as a player. Helping others reach their goals can matter just as much.",
          "To him, ISTe is more than a team name or a tag before a nickname. It is a place where young players can grow, gain experience and prove themselves.",
          "He wants ISTe not only to enter tournaments but also to make its own mark on Counter-Strike's history."
        ]
      }
    ],
    "quote": "“You don't always have to stand at the top yourself to be part of something great. Sometimes helping others get there matters more.”",
    "quoteAttribution": "Pasha Bas · approach to team development",
    "related": "Related pages",
    "links": [
      {
        "to": "/history",
        "label": "Yevhenii Oleksandrovych Lapin",
        "detail": "Founder · Technology and marketing"
      },
      {
        "to": "/team",
        "label": "ISTe roster",
        "detail": "Main team and academy"
      },
      {
        "to": "/news",
        "label": "ISTe news",
        "detail": "Matches and team updates"
      }
    ],
    "sourceLabel": "Source note",
    "sourceText": "This biography is based on Pasha Bas's account supplied for the official ISTe website. Personal motivations and goals reflect his own perspective. The ESEA result belongs to the team as a whole.",
    "sourceLink": "View ISTe matches",
    "returnLabel": "Founder's profile",
    "otherPeople": "ISTe leadership"
  }
};


export default function CoFounderPasha() {
  const { language } = useLanguage();
  const copy = COPY[language] || COPY.uk;

  return (
    <main className="history-page pasha-profile">
      <div className="history-article">
        <header className="history-article__header pasha-profile__hero">
          <nav className="history-article__breadcrumb" aria-label={copy.breadcrumb}>
            <Link to="/history">ISTe</Link>
            <span aria-hidden="true">/</span>
            <span>{copy.breadcrumb}</span>
          </nav>
          <p className="history-article__kicker">
            <span className="history-article__kicker-dot" aria-hidden="true" />{copy.label}
          </p>
          <div className="pasha-profile__hero-content">
            <div>
              <h1>{copy.name}</h1>
              <p className="history-article__role">{copy.role}</p>
            </div>
            <span className="pasha-profile__hero-mark" aria-hidden="true">ISTe<span>.</span></span>
          </div>
          <div className="history-article__header-rule" aria-hidden="true" />
        </header>

        <div className="history-article__layout">
          <nav className="history-contents" aria-label={copy.contents}>
            <span className="history-contents__label">{copy.contents}</span>
            <ol>
              {copy.sections.map((section) => (
                <li key={section.id}>
                  <a href={"#" + section.id}>
                    <span aria-hidden="true">{section.number}</span>{section.heading}
                  </a>
                </li>
              ))}
              <li>
                <a href="#related"><span aria-hidden="true">06</span>{copy.related}</a>
              </li>
            </ol>
            <div className="history-contents__brand" aria-hidden="true">ISTe<span>.</span></div>
          </nav>

          <article className="history-biography">
            <p className="history-biography__lead">{copy.lead}</p>
            <section className="history-timeline" aria-label={copy.timelineTitle}>
              <h2>{copy.timelineTitle}</h2>
              <ol>
                {copy.timeline.map(([year, event], index) => (
                  <li key={index}><time>{year}</time><span>{event}</span></li>
                ))}
              </ol>
            </section>

            {copy.sections.map((section) => (
              <section
                className="history-biography__section"
                id={section.id}
                key={section.id}
                aria-labelledby={"pasha-heading-" + section.id}
              >
                <div className="history-biography__heading">
                  <span aria-hidden="true">{section.number}</span>
                  <h2 id={"pasha-heading-" + section.id}>{section.heading}</h2>
                </div>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </section>
            ))}

            <blockquote className="pasha-profile__quote">
              <span className="pasha-profile__quote-sign" aria-hidden="true">“</span>
              <p>{copy.quote}</p>
              <footer>{copy.quoteAttribution}</footer>
            </blockquote>

            <section className="history-biography__section" id="related" aria-labelledby="pasha-related-heading">
              <div className="history-biography__heading">
                <span aria-hidden="true">06</span>
                <h2 id="pasha-related-heading">{copy.related}</h2>
              </div>
              <div className="history-related">
                {copy.links.map(item => (
                  <Link className="history-related__link" key={item.to} to={item.to}>
                    <span><strong>{item.label}</strong><small>{item.detail}</small></span>
                    <span className="history-related__arrow" aria-hidden="true">↗</span>
                  </Link>
                ))}
              </div>
              <div className="history-biography__source">
                <strong>{copy.sourceLabel}</strong>
                <p>{copy.sourceText}</p>
                <ul className="history-biography__references pasha-profile__reference">
                  <li>
                    <Link to="/matches">{copy.sourceLink}<span aria-hidden="true">↗</span></Link>
                  </li>
                </ul>
              </div>
            </section>
          </article>

          <aside className="history-infobox pasha-profile__infobox" aria-label={copy.infobox}>
            <div className="history-infobox__top">
              <span className="history-infobox__tag">{copy.infobox}</span>
              <span className="history-infobox__verified">ISTe</span>
            </div>
            <div className="pasha-profile__portrait" role="img" aria-label={copy.noPhoto}>
              <span className="pasha-profile__portrait-grid" aria-hidden="true" />
              <span className="pasha-profile__portrait-text" aria-hidden="true">PB<span>.</span></span>
              <span className="pasha-profile__portrait-caption" aria-hidden="true">ISTe / CO-FOUNDER</span>
            </div>
            <div className="pasha-profile__infobox-name">{copy.infoboxName}</div>
            <div className="history-infobox__role">{copy.role}</div>
            <dl className="history-infobox__facts">
              {copy.details.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <Link to="/history" className="history-infobox__contact">
              {copy.returnLabel}<span aria-hidden="true">↗</span>
            </Link>
          </aside>
        </div>
        <LeadershipDirectory language={language} current="pasha" />
      </div>
    </main>
  );
}
