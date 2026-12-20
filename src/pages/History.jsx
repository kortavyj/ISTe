import { Link } from "react-router-dom";

import { useLanguage } from "../i18n/LanguageContext.jsx";
import founderPhoto from "../assets/history/evgeniy_kortavyj.webp";
import LeadershipDirectory from "../components/LeadershipDirectory.jsx";

import "./History.css";

const COPY = {
  "uk": {
    "breadcrumb": "Засновники та керівництво",
    "label": "БІОГРАФІЯ ЗАСНОВНИКА / ISTe",
    "name": "Лапін Євгеній Олександрович",
    "role": "Kortavyj · Засновник і співкерівник ISTe",
    "introduction": "Євгеній Олександрович Лапін, відомий під псевдонімом Kortavyj, — засновник кіберспортивної організації ISTe. Із 2022 року він розвиває проєкт, що пройшов шлях від невеликої команди Counter-Strike до організації з власними цифровими сервісами, медіа та спільнотою. У відновленій ISTe відповідає за технічні рішення й маркетинг.",
    "contents": "Зміст",
    "infobox": "Основні відомості",
    "portrait": "Євгеній Лапін (Kortavyj), засновник ISTe",
    "portraitCaption": "Євгеній Лапін · Kortavyj",
    "details": [
      [
        "Повне ім’я",
        "Лапін Євгеній Олександрович"
      ],
      [
        "Псевдонім",
        "Kortavyj"
      ],
      [
        "Місто",
        "Дніпро, Україна"
      ],
      [
        "Організація",
        "ISTe / ISTesport"
      ],
      [
        "Заснування ISTe",
        "2022 рік"
      ],
      [
        "Роль",
        "Засновник і співкерівник"
      ],
      [
        "Відповідальність",
        "Технології та маркетинг"
      ]
    ],
    "timelineLabel": "Ключові етапи",
    "timeline": [
      [
        "2019",
        "Перший комп’ютер і Counter-Strike"
      ],
      [
        "2022",
        "Створення ISTe"
      ],
      [
        "2024",
        "Приєднання Mo1say"
      ],
      [
        "2025",
        "Призупинення роботи"
      ],
      [
        "2026",
        "Відродження ISTe"
      ]
    ],
    "sections": [
      {
        "id": "beginnings",
        "number": "01",
        "heading": "Початок захоплення кіберспортом",
        "paragraphs": [
          "У 2019 році в Євгенія з’явився перший власний комп’ютер. Однією з перших ігор стала Counter-Strike. Звичайне захоплення поступово перетворилося на щоденну практику: він багато грав, удосконалював навички та знайомився зі змагальною стороною гри.",
          "Згодом Євгеній перейшов на платформу FACEIT. Досвід командних матчів і бажання виступати разом з іншими гравцями стали передумовами створення власного колективу."
        ]
      },
      {
        "id": "founding",
        "number": "02",
        "heading": "Заснування ISTe (2022)",
        "paragraphs": [
          "У 2022 році Євгеній зібрав першу команду ISTe, вирішивши спробувати себе не лише як гравець, а і як організатор кіберспортивного колективу. На початковому етапі це був невеликий проєкт, об’єднаний інтересом до Counter-Strike та командних змагань.",
          "Перші роки принесли як успішні виступи, так і невдачі. Зміни складу, пошук взаєморозуміння та організаційний досвід поступово визначили подальший напрям розвитку ISTe."
        ]
      },
      {
        "id": "growth",
        "number": "03",
        "heading": "Розвиток і перерва (2024–2025)",
        "paragraphs": [
          "У 2024 році до ISTe приєднався Михайло, відомий під псевдонімом Mo1say. Він став співзасновником проєкту та долучився до наступного етапу розвитку команди.",
          "Упродовж 2024–2025 років ISTe розширювала свою діяльність і продовжувала брати участь у змаганнях. Проте у 2025 році через складні життєві обставини Євгеній ухвалив рішення призупинити роботу організації. Ця пауза завершила перший етап історії ISTe."
        ]
      },
      {
        "id": "return",
        "number": "04",
        "heading": "Відродження організації (2026)",
        "paragraphs": [
          "У 2026 році Євгеній вирішив відновити ISTe. Метою стало не просто повернення до матчів, а створення стійкішої організаційної структури з технічною інфраструктурою, власними інформаційними ресурсами та впізнаваною айдентикою.",
          "До відновленого проєкту він запросив Павла як співзасновника та співкерівника. Павло взяв на себе роль куратора ігрового напряму, тоді як Євгеній зосередився на технологіях, цифрових рішеннях і маркетингу. Біографію Павла буде підготовлено окремо.",
          "Із невеликого командного проєкту ISTe почала перетворюватися на ширшу кіберспортивну організацію з власним сайтом, медійними каналами та інструментами для взаємодії зі спільнотою."
        ]
      },
      {
        "id": "work",
        "number": "05",
        "heading": "Технічна та маркетингова діяльність",
        "paragraphs": [
          "У ISTe Євгеній відповідає за технічний розвиток, зокрема вебсайт, цифрову інфраструктуру, автоматизацію робочих процесів та підтримку онлайн-сервісів.",
          "Ще один напрям його роботи — маркетинг: представлення організації в інформаційному просторі, розвиток бренду, підготовка новин і цифрового контенту. Такий розподіл обов’язків дає змогу поєднувати управління командним проєктом з розробкою власних технологічних інструментів."
        ]
      },
      {
        "id": "results",
        "number": "06",
        "heading": "Кіберспортивні досягнення ISTe",
        "paragraphs": [
          "За словами засновника, у 2025–2026 роках команда неодноразово перемагала на турнірах Normal Competitive. Перелік цих змагань і результати можуть бути доповнені після отримання архівних посилань.",
          "13 грудня 2026 року ISTe перемогла wczutkaTV з рахунком 3:0 у фінальному протистоянні плей-оф ESEA Season 59 Europe Open10 B. Результат приніс команді перемогу у своїй групі дивізіону Open10, а не титул чемпіона всієї Європи.",
          "Виступи на ESEA стали важливою частиною нового етапу ISTe після відновлення організації у 2026 році."
        ]
      },
      {
        "id": "media",
        "number": "07",
        "heading": "Медіа та подальший розвиток",
        "paragraphs": [
          "Під псевдонімом Kortavyj Євгеній також займається ігровими трансляціями та створенням контенту. Відкриті записи Twitch фіксують, зокрема, трансляції матчів ISTe в межах UESF Ukrainian Championship 2026.",
          "Довгострокова мета Євгенія — розвивати ISTe як спільноту, у якій гравці можуть удосконалювати майстерність, знаходити команду, брати участь у змаганнях і бути частиною спільного проєкту."
        ]
      },
      {
        "id": "personal",
        "number": "08",
        "heading": "Особисте життя",
        "paragraphs": [
          "Євгеній Лапін проживає у місті Дніпро, Україна. Перебуває у стосунках із Кристиною Денисівною Антоненко."
        ]
      }
    ],
    "linksHeading": "Пов’язані матеріали",
    "related": [
      {
        "label": "Бас Паша",
        "to": "/history/pasha-bas",
        "detail": "Співзасновник ISTe · Куратор ігрового напряму"
      },
      {
        "label": "Склад ISTe",
        "to": "/team",
        "detail": "Основна команда та академія"
      },
      {
        "label": "Новини ISTe",
        "to": "/news",
        "detail": "Турнірні результати та події"
      },
      {
        "label": "Партнери ISTe",
        "to": "/partners",
        "detail": "Офіційні співпраці"
      }
    ],
    "sourceTitle": "Про джерела",
    "sourceText": "Історію заснування, зміни керівництва та особисту біографію викладено зі слів Євгенія Лапіна. Публічні результати матчів і трансляцій можна перевірити за посиланнями нижче. Це офіційна сторінка організації, а не незалежна стаття Вікіпедії.",
    "sourcesHeading": "Публічні джерела",
    "sources": [
      {
        "label": "ESEA Tracker — результати ISTe",
        "url": "https://eseatracker.ru/en/teams/iste/matches"
      },
      {
        "label": "ESEA Tracker — фінал ISTe проти wczutkaTV",
        "url": "https://eseatracker.ru/en/match/1-e69a844a-6edf-4630-9f5a-dac5b8b42631/iste-vs-wczutkatv"
      },
      {
        "label": "Twitch — Kortavyj",
        "url": "https://www.twitch.tv/kortavyj"
      },
      {
        "label": "TwitchMetrics — записи трансляцій Kortavyj",
        "url": "https://www.twitchmetrics.net/c/953211566-kortavyj/streams"
      }
    ],
    "contact": "Зв’язатися з ISTe"
  },
  "ru": {
    "breadcrumb": "Основатели и руководство",
    "label": "БИОГРАФИЯ ОСНОВАТЕЛЯ / ISTe",
    "name": "Лапин Евгений Александрович",
    "role": "Kortavyj · Основатель и соруководитель ISTe",
    "introduction": "Евгений Александрович Лапин, известный под ником Kortavyj, — основатель киберспортивной организации ISTe. С 2022 года он развивает проект, прошедший путь от небольшой команды Counter-Strike до организации с собственными цифровыми сервисами, медиа и сообществом. В возрождённой ISTe отвечает за техническую часть и маркетинг.",
    "contents": "Содержание",
    "infobox": "Основные сведения",
    "portrait": "Евгений Лапин (Kortavyj), основатель ISTe",
    "portraitCaption": "Евгений Лапин · Kortavyj",
    "details": [
      [
        "Полное имя",
        "Лапин Евгений Александрович"
      ],
      [
        "Псевдоним",
        "Kortavyj"
      ],
      [
        "Город",
        "Днепр, Украина"
      ],
      [
        "Организация",
        "ISTe / ISTesport"
      ],
      [
        "Основание ISTe",
        "2022 год"
      ],
      [
        "Роль",
        "Основатель и соруководитель"
      ],
      [
        "Ответственность",
        "Технологии и маркетинг"
      ]
    ],
    "timelineLabel": "Ключевые этапы",
    "timeline": [
      [
        "2019",
        "Первый компьютер и Counter-Strike"
      ],
      [
        "2022",
        "Создание ISTe"
      ],
      [
        "2024",
        "Присоединение Mo1say"
      ],
      [
        "2025",
        "Пауза в работе"
      ],
      [
        "2026",
        "Возрождение ISTe"
      ]
    ],
    "sections": [
      {
        "id": "beginnings",
        "number": "01",
        "heading": "Начало пути в киберспорте",
        "paragraphs": [
          "В 2019 году у Евгения появился первый собственный компьютер. Одной из первых игр стала Counter-Strike. Со временем увлечение превратилось в ежедневную практику: он много играл, улучшал навыки и погружался в соревновательную сторону игры.",
          "Позже Евгений перешёл на платформу FACEIT. Опыт командных матчей и желание выступать вместе с другими игроками стали основой для создания собственного коллектива."
        ]
      },
      {
        "id": "founding",
        "number": "02",
        "heading": "Основание ISTe (2022)",
        "paragraphs": [
          "В 2022 году Евгений собрал первую команду ISTe, решив попробовать себя не только в роли игрока, но и в качестве организатора киберспортивного коллектива. Изначально это был небольшой проект, объединённый интересом к Counter-Strike и командным соревнованиям.",
          "Первые годы принесли как успешные выступления, так и неудачи. Смена состава, поиск взаимодействия и организационный опыт помогли определить дальнейший путь ISTe."
        ]
      },
      {
        "id": "growth",
        "number": "03",
        "heading": "Развитие и перерыв (2024–2025)",
        "paragraphs": [
          "В 2024 году к ISTe присоединился Михаил, известный под ником Mo1say. Он стал сооснователем проекта и участвовал в следующем этапе развития команды.",
          "В 2024–2025 годах ISTe продолжала расширяться и участвовать в соревнованиях. Но в 2025 году из-за сложных жизненных обстоятельств Евгений решил приостановить деятельность организации."
        ]
      },
      {
        "id": "return",
        "number": "04",
        "heading": "Возрождение организации (2026)",
        "paragraphs": [
          "В 2026 году Евгений решил восстановить ISTe. Целью было не только возвращение к матчам, но и создание более устойчивой структуры с технической инфраструктурой, информационными ресурсами и узнаваемым оформлением.",
          "К возрождённому проекту он пригласил Павла в качестве сооснователя и соруководителя. Павел стал куратором игрового направления, а Евгений сосредоточился на технологиях, цифровых решениях и маркетинге. Отдельная биография Павла будет подготовлена позже.",
          "Из небольшой команды ISTe начала развиваться в более широкую киберспортивную организацию с собственным сайтом, медиа и инструментами для сообщества."
        ]
      },
      {
        "id": "work",
        "number": "05",
        "heading": "Техническая и маркетинговая деятельность",
        "paragraphs": [
          "В ISTe Евгений отвечает за техническое развитие: сайт, цифровую инфраструктуру, автоматизацию процессов и сопровождение онлайн-сервисов.",
          "Также он занимается маркетингом, информационным представлением организации, развитием бренда, подготовкой новостей и цифрового контента."
        ]
      },
      {
        "id": "results",
        "number": "06",
        "heading": "Киберспортивные достижения ISTe",
        "paragraphs": [
          "По словам основателя, в 2025–2026 годах команда неоднократно побеждала на турнирах Normal Competitive. Список соревнований будет дополнен после получения архивных результатов.",
          "13 декабря 2026 года ISTe победила wczutkaTV со счётом 3:0 в финальной серии плей-офф ESEA Season 59 Europe Open10 B. Это победа в своей группе дивизиона Open10, а не чемпионство во всей Европе.",
          "Выступления на ESEA стали важной частью нового этапа проекта после восстановления ISTe в 2026 году."
        ]
      },
      {
        "id": "media",
        "number": "07",
        "heading": "Медиа и планы развития",
        "paragraphs": [
          "Под ником Kortavyj Евгений занимается стримингом и созданием контента. В публичных записях Twitch есть в том числе трансляции матчей ISTe в рамках UESF Ukrainian Championship 2026.",
          "Его долгосрочная цель — развивать ISTe как сообщество, где игроки могут совершенствовать навыки, находить команду, участвовать в соревнованиях и строить общую историю."
        ]
      },
      {
        "id": "personal",
        "number": "08",
        "heading": "Личная жизнь",
        "paragraphs": [
          "Евгений Лапин проживает в городе Днепр, Украина. Состоит в отношениях с Кристиной Денисовной Антоненко."
        ]
      }
    ],
    "linksHeading": "Связанные материалы",
    "related": [
      {
        "label": "Бас Паша",
        "to": "/history/pasha-bas",
        "detail": "Сооснователь ISTe · Куратор игрового направления"
      },
      {
        "label": "Состав ISTe",
        "to": "/team",
        "detail": "Основная команда и академия"
      },
      {
        "label": "Новости ISTe",
        "to": "/news",
        "detail": "Турнирные результаты и события"
      },
      {
        "label": "Партнёры ISTe",
        "to": "/partners",
        "detail": "Официальное сотрудничество"
      }
    ],
    "sourceTitle": "Об источниках",
    "sourceText": "История основания, изменения руководства и биографические сведения изложены со слов Евгения Лапина. Результаты матчей и стримов можно проверить по публичным ссылкам. Это официальная страница организации, а не независимая статья Википедии.",
    "sourcesHeading": "Публичные источники",
    "sources": [
      {
        "label": "ESEA Tracker — результаты ISTe",
        "url": "https://eseatracker.ru/en/teams/iste/matches"
      },
      {
        "label": "ESEA Tracker — финал против wczutkaTV",
        "url": "https://eseatracker.ru/en/match/1-e69a844a-6edf-4630-9f5a-dac5b8b42631/iste-vs-wczutkatv"
      },
      {
        "label": "Twitch — Kortavyj",
        "url": "https://www.twitch.tv/kortavyj"
      },
      {
        "label": "TwitchMetrics — записи трансляций",
        "url": "https://www.twitchmetrics.net/c/953211566-kortavyj/streams"
      }
    ],
    "contact": "Связаться с ISTe"
  },
  "en": {
    "breadcrumb": "Founders and leadership",
    "label": "FOUNDER BIOGRAPHY / ISTe",
    "name": "Yevhenii Oleksandrovych Lapin",
    "role": "Kortavyj · Founder and co-lead of ISTe",
    "introduction": "Yevhenii Oleksandrovych Lapin, known online as Kortavyj, founded the ISTe esports organization. Since 2022, he has developed it from a small Counter-Strike team into an organization with digital services, media and a community. He oversees technical development and marketing.",
    "contents": "Contents",
    "infobox": "At a glance",
    "portrait": "Yevhenii Lapin (Kortavyj), founder of ISTe",
    "portraitCaption": "Yevhenii Lapin · Kortavyj",
    "details": [
      [
        "Full name",
        "Yevhenii Oleksandrovych Lapin"
      ],
      [
        "Alias",
        "Kortavyj"
      ],
      [
        "Based in",
        "Dnipro, Ukraine"
      ],
      [
        "Organization",
        "ISTe / ISTesport"
      ],
      [
        "ISTe founded",
        "2022"
      ],
      [
        "Role",
        "Founder and co-lead"
      ],
      [
        "Focus",
        "Technology and marketing"
      ]
    ],
    "timelineLabel": "Key milestones",
    "timeline": [
      [
        "2019",
        "First computer and Counter-Strike"
      ],
      [
        "2022",
        "ISTe is founded"
      ],
      [
        "2024",
        "Mo1say joins"
      ],
      [
        "2025",
        "Operations paused"
      ],
      [
        "2026",
        "ISTe returns"
      ]
    ],
    "sections": [
      {
        "id": "beginnings",
        "number": "01",
        "heading": "Getting into esports",
        "paragraphs": [
          "Yevhenii got his first computer in 2019. Counter-Strike was among his first games, and a casual interest soon turned into regular competitive practice.",
          "He later moved to FACEIT, where team-based competition inspired him to create a roster of his own."
        ]
      },
      {
        "id": "founding",
        "number": "02",
        "heading": "Founding ISTe (2022)",
        "paragraphs": [
          "In 2022, Yevhenii established the first ISTe team, taking on an organizing role alongside his interest in playing Counter-Strike. It began as a small group of players who wanted to compete together.",
          "Early seasons featured both successes and setbacks, including roster changes and the challenge of building consistent teamwork."
        ]
      },
      {
        "id": "growth",
        "number": "03",
        "heading": "Growth and a break (2024–2025)",
        "paragraphs": [
          "In 2024, Mykhailo, known as Mo1say, joined ISTe and became a co-founder, taking part in the team's next phase of development.",
          "Through 2024 and 2025, the project continued to grow and compete. In 2025, however, Yevhenii paused operations due to difficult personal circumstances."
        ]
      },
      {
        "id": "return",
        "number": "04",
        "heading": "Reviving ISTe (2026)",
        "paragraphs": [
          "Yevhenii revived ISTe in 2026 with the aim of creating a stronger organizational structure, technical infrastructure and dedicated media channels.",
          "He invited Pavlo to join as a co-founder and co-lead of the revived project. Pavlo took responsibility for the competitive side, while Yevhenii focused on technology, digital systems and marketing. A separate profile of Pavlo is planned.",
          "From its small-team origins, ISTe began growing into a broader esports organization with its own website, media channels and community tools."
        ]
      },
      {
        "id": "work",
        "number": "05",
        "heading": "Technology and marketing",
        "paragraphs": [
          "At ISTe, Yevhenii is responsible for technical development, including the website, digital infrastructure, workflow automation and online services.",
          "His marketing work includes communicating team news, developing the brand and producing digital content."
        ]
      },
      {
        "id": "results",
        "number": "06",
        "heading": "ISTe competitive results",
        "paragraphs": [
          "According to the founder, ISTe recorded multiple wins in Normal Competitive tournaments during 2025–2026. Those results can be documented more fully when archived records are available.",
          "On December 13, 2026, ISTe defeated wczutkaTV 3–0 in the ESEA Season 59 Europe Open10 B playoff final. The achievement was a victory in its Open10 B group, not an overall European championship.",
          "These ESEA results marked an important milestone following the team's return in 2026."
        ]
      },
      {
        "id": "media",
        "number": "07",
        "heading": "Media and future direction",
        "paragraphs": [
          "Under the Kortavyj name, Yevhenii also produces gaming content and streams. Public Twitch records include ISTe matches from the UESF Ukrainian Championship 2026.",
          "His long-term goal is to develop ISTe as a community in which players can improve, find teammates, compete and build a shared history."
        ]
      },
      {
        "id": "personal",
        "number": "08",
        "heading": "Personal life",
        "paragraphs": [
          "Yevhenii Lapin lives in Dnipro, Ukraine. He is in a relationship with Krystyna Denysivna Antonenko."
        ]
      }
    ],
    "linksHeading": "Related pages",
    "related": [
      {
        "label": "Pasha Bas",
        "to": "/history/pasha-bas",
        "detail": "ISTe co-founder · Competitive division lead"
      },
      {
        "label": "ISTe roster",
        "to": "/team",
        "detail": "Main team and academy"
      },
      {
        "label": "ISTe news",
        "to": "/news",
        "detail": "Matches and organizational updates"
      },
      {
        "label": "ISTe partners",
        "to": "/partners",
        "detail": "Official collaborations"
      }
    ],
    "sourceTitle": "About the sources",
    "sourceText": "The founding story, leadership history and personal biography are based on Yevhenii Lapin's account. Match results and broadcasts can be checked through the public sources below. This is an official organization profile, not an independently researched Wikipedia article.",
    "sourcesHeading": "Public sources",
    "sources": [
      {
        "label": "ESEA Tracker — ISTe results",
        "url": "https://eseatracker.ru/en/teams/iste/matches"
      },
      {
        "label": "ESEA Tracker — final vs wczutkaTV",
        "url": "https://eseatracker.ru/en/match/1-e69a844a-6edf-4630-9f5a-dac5b8b42631/iste-vs-wczutkatv"
      },
      {
        "label": "Twitch — Kortavyj",
        "url": "https://www.twitch.tv/kortavyj"
      },
      {
        "label": "TwitchMetrics — past broadcasts",
        "url": "https://www.twitchmetrics.net/c/953211566-kortavyj/streams"
      }
    ],
    "contact": "Contact ISTe"
  }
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
              <li><a href="#related"><span aria-hidden="true">{String(copy.sections.length + 1).padStart(2, "0")}</span>{copy.linksHeading}</a></li>
            </ol>
            <div className="history-contents__brand" aria-hidden="true">ISTe<span>.</span></div>
          </nav>

          <article className="history-biography">
            <p className="history-biography__lead">{copy.introduction}</p>
            <section className="history-timeline" aria-label={copy.timelineLabel}>
              <h2>{copy.timelineLabel}</h2>
              <ol>
                {copy.timeline.map(([year, event]) => (
                  <li key={year}><time>{year}</time><span>{event}</span></li>
                ))}
              </ol>
            </section>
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
                <span aria-hidden="true">{String(copy.sections.length + 1).padStart(2, "0")}</span>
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
                <h3>{copy.sourcesHeading}</h3>
                <ul className="history-biography__references">
                  {copy.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noopener noreferrer">
                        {source.label}<span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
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
        <LeadershipDirectory language={language} current="kortavyj" />
      </div>
    </main>
  );
}
