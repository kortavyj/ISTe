import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import { useLanguage } from "../i18n/LanguageContext.jsx";
import { ACADEMY_PLAYERS } from "../data/academyRoster.js";
import founderPhoto from "../assets/history/evgeniy_kortavyj.webp";

const SITE_URL = "https://www.istesport.com";
const DEFAULT_IMAGE = `${SITE_URL}/og-image-v3.png`;

const OG_LOCALE = {
  uk: "uk_UA",
  ru: "ru_RU",
  en: "en_US",
};

const SEO = {
  uk: {
    fallback: {
      title: "ISTesport",
      description:
        "Офіційний сайт кіберспортивної команди ISTesport.",
    },
    pages: {
      "/": {
        title:
          "ISTesport | Офіційний сайт кіберспортивної команди",
        description:
          "ISTesport — офіційний сайт кіберспортивної команди CS2: склад, матчі, результати, новини та історія клубу.",
      },
      "/team/academy": {
        title: "Склад ISTe Academy CS2 | Гравці та фото",
        description: "Гравці ISTe Academy: імена, нікнейми, ролі, фотографії, FACEIT і соцмережі учасників.",
      },
      "/team": {
        title:
          "Склад ISTesport з CS2 | Гравці команди",
        description:
          "Актуальний склад ISTesport з CS2: гравці, ролі, статистика FACEIT та офіційні соціальні мережі учасників команди.",
      },
      "/tournaments": {
        title: "Турніри ISTesport | Змагання CS2",
        description: "Турніри ISTesport з Counter-Strike 2: змагання, турнірні сітки та інформація для команд.",
      },
      "/matches": {
        title:
          "Матчі ISTesport | Результати та розклад",
        description:
          "Майбутні та завершені матчі ISTesport, результати зустрічей і актуальні дані команди з FACEIT.",
      },
      "/news": {
        title:
          "Новини ISTesport | Команда, турніри та оновлення",
        description:
          "Офіційні новини ISTesport: зміни складу, турніри, матчі, результати та оновлення кіберспортивного клубу.",
      },
      "/partners": {
        title:
          "Партнери ISTesport | Співпраця з командою",
        description:
          "Офіційні партнери ISTesport та інформація для брендів, організаторів турнірів і медіапроєктів.",
      },
      "/history": {
        title: "Лапін Євгеній Олександрович (Kortavyj) | Засновник ISTe",
        description: "Офіційна біографія Євгенія Лапіна: створення ISTe у 2022 році, повернення у 2026-му, технології, медіа та кіберспорт.",
      },
      "/history/pasha-bas": {
        title: "Бас Паша | Співзасновник ISTe та куратор ігрового напряму",
        description: "Паша Бас: Counter-Strike з 2014 року, робота зі складом ISTe, відродження команди у 2026 році та амбіції Major.",
      },
      "/collaborate": { title: "Співпраця та партнерство з ISTe | Для брендів і клубів", description: "Партнерство з ISTe: кіберспортивні турніри, інтеграції брендів, розробка цифрових рішень та форма звернення." },
      "/discord": { title: "Discord бот ISTe | Інструменти для спільнот", description: "Discord бот ISTe для ігрових серверів: можливості, інструменти та інформація про проєкт." },
      "/highlights": { title: "Хайлайти ISTe | Кіберспортивні моменти", description: "Добірка ігрових хайлайтів та відеоматеріалів ISTe." },
      "/support": { title: "Підтримка ISTe | Допомога користувачам", description: "Довідка та підтримка користувачів сайту й сервісів ISTe." },
      "/contacts": {
        title:
          "Контакти ISTesport | Зв’язатися з командою",
        description:
          "Офіційні контакти ISTesport для партнерства, турнірів, медіапроєктів і зв’язку з командою.",
      },
    },
    founder: {
      pageName:
        "Лапін Євгеній Олександрович (Kortavyj) — засновник ISTe",
      pageDescription:
        "Офіційна біографія Євгенія Лапіна (Kortavyj), засновника та співкерівника ISTe.",
      personDescription:
        "Засновник ISTe, відповідає за технології та маркетинг.",
    },
  },

  ru: {
    fallback: {
      title: "ISTesport",
      description:
        "Официальный сайт киберспортивной команды ISTesport.",
    },
    pages: {
      "/": {
        title:
          "ISTesport | Официальный сайт киберспортивной команды",
        description:
          "ISTesport — официальный сайт киберспортивной команды CS2: состав, матчи, результаты, новости и история клуба.",
      },
      "/team/academy": {
        title: "Состав ISTe Academy CS2 | Игроки и фото",
        description: "Игроки ISTe Academy: имена, никнеймы, роли, фотографии, FACEIT и социальные сети участников.",
      },
      "/team": {
        title:
          "Состав ISTesport по CS2 | Игроки команды",
        description:
          "Актуальный состав ISTesport по CS2: игроки, роли, FACEIT статистика и официальные социальные сети участников команды.",
      },
      "/tournaments": {
        title: "Турниры ISTesport | Соревнования CS2",
        description: "Турниры ISTesport по Counter-Strike 2: соревнования, турнирные сетки и информация для команд.",
      },
      "/matches": {
        title:
          "Матчи ISTesport | Результаты и расписание",
        description:
          "Предстоящие и завершённые матчи ISTesport, результаты встреч и актуальные данные команды с FACEIT.",
      },
      "/news": {
        title:
          "Новости ISTesport | Команда, турниры и обновления",
        description:
          "Официальные новости ISTesport: изменения состава, турниры, матчи, результаты и обновления киберспортивного клуба.",
      },
      "/partners": {
        title:
          "Партнёры ISTesport | Сотрудничество с командой",
        description:
          "Официальные партнёры ISTesport и информация для брендов, организаторов турниров и медиапроектов.",
      },
      "/history": {
        title: "Лапин Евгений Александрович (Kortavyj) | Основатель ISTe",
        description: "Биография Евгения Лапина: создание ISTe в 2022 году, возрождение в 2026-м, технологии и маркетинг.",
      },
      "/history/pasha-bas": {
        title: "Бас Паша | Сооснователь ISTe и куратор игрового направления",
        description: "Биография Паши Баса: Counter-Strike с 2014 года, работа с составом ISTe, достижения и планы.",
      },
      "/collaborate": { title: "Сотрудничество с ISTe | Партнёрам и брендам", description: "Предложения ISTe для брендов: киберспортивные турниры, рекламные интеграции, цифровые решения и форма заявки." },
      "/discord": { title: "Discord бот ISTe | Инструменты для сообществ", description: "Discord бот ISTe для игровых серверов, функции и информация о сервисе." },
      "/highlights": { title: "Хайлайты ISTe | Игровые моменты", description: "Видеоролики и яркие игровые моменты сообщества ISTe." },
      "/support": { title: "Поддержка ISTe | Помощь пользователям", description: "Справка и помощь пользователям сайта и сервисов ISTe." },
      "/contacts": {
        title:
          "Контакты ISTesport | Связаться с командой",
        description:
          "Официальные контакты ISTesport для партнёрства, турниров, медиапроектов и связи с командой.",
      },
    },
    founder: {
      pageName:
        "Евгений Kortavyj — основатель ISTe",
      pageDescription:
        "Официальная страница Евгения, известного под ником Kortavyj, основателя и владельца ISTesport, стримера и музыканта.",
      personDescription:
        "Основатель и владелец ISTesport, стример и музыкант.",
    },
  },

  en: {
    fallback: {
      title: "ISTesport",
      description:
        "Official website of the ISTesport team.",
    },
    pages: {
      "/": {
        title:
          "ISTesport | Official Esports Team Website",
        description:
          "ISTesport — official CS2 esports team website with roster, matches, results, news and club history.",
      },
      "/team/academy": {
        title: "ISTe Academy CS2 Roster | Player Photos",
        description: "ISTe Academy CS2 players: names, nicknames, roles, photos, FACEIT and social profiles.",
      },
      "/team": {
        title:
          "ISTesport CS2 Roster | Team Players",
        description:
          "Current ISTesport CS2 roster: players, roles, FACEIT statistics and official social profiles.",
      },
      "/tournaments": {
        title: "ISTesport Tournaments | CS2 Competitions",
        description: "ISTesport Counter-Strike 2 tournaments, brackets, competitions and information for participating teams.",
      },
      "/matches": {
        title:
          "ISTesport Matches | Results and Schedule",
        description:
          "Upcoming and completed ISTesport matches, results and current FACEIT team data.",
      },
      "/news": {
        title:
          "ISTesport News | Team, Tournaments and Updates",
        description:
          "Official ISTesport news: roster changes, tournaments, matches, results and club updates.",
      },
      "/partners": {
        title:
          "ISTesport Partners | Work With the Team",
        description:
          "Official ISTesport partners and information for brands, tournament organizers and media projects.",
      },
      "/history": {
        title: "Yevhenii Oleksandrovych Lapin (Kortavyj) | ISTe Founder",
        description: "Founder Yevhenii Lapin's story: creating ISTe in 2022, its revival in 2026, technology and marketing.",
      },
      "/history/pasha-bas": {
        title: "Pasha Bas | ISTe Co-founder and Competitive Team Lead",
        description: "Pasha Bas on his Counter-Strike journey since 2014, reviving ISTe, team leadership and future ambitions.",
      },
      "/collaborate": { title: "ISTe Partnerships | Brands and Esports Clubs", description: "Partner with ISTe for esports tournaments, brand activations and digital solutions. Send a collaboration request." },
      "/discord": { title: "ISTe Discord Bot | Community Tools", description: "Explore ISTe Discord bot tools and features for gaming communities." },
      "/highlights": { title: "ISTe Highlights | Esports Clips", description: "Watch esports highlights and gaming videos from ISTe." },
      "/support": { title: "ISTe Support | Help Center", description: "Help and support for ISTe website and services." },
      "/contacts": {
        title:
          "ISTesport Contacts | Contact the Team",
        description:
          "Official ISTesport contacts for partnerships, tournaments, media projects and team inquiries.",
      },
    },
    founder: {
      pageName:
        "Yevhenii Oleksandrovych Lapin (Kortavyj) — Founder of ISTe",
      pageDescription:
        "Official profile of Yevhenii Oleksandrovych Lapin, ISTe founder and technology and marketing lead.",
      personDescription:
        "ISTe founder overseeing technology and marketing.",
    },
  },
};

const noIndexPaths = new Set([
  "/shop",
  "/privacy",
  "/terms",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/blocked",
  "/account",
  "/users",
  "/admin/news",
  "/owner/users",
  "/owner/shop",
]);

const PROFILE_JSON_LD_ID =
  "iste-founder-profile-jsonld";

function getFounderProfileSchema(language) {
  const content = SEO[language] ?? SEO.uk;

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id":
      "https://www.istesport.com/history#profilepage",
    url: "https://www.istesport.com/history",
    name: content.founder.pageName,
    description:
      content.founder.pageDescription,
    inLanguage: language,
    isPartOf: {
      "@id":
        "https://www.istesport.com/#website",
    },
    publisher: {
      "@id":
        "https://www.istesport.com/#organization",
    },
    mainEntity: {
      "@type": "Person",
      "@id":
        "https://www.istesport.com/history#person",
      name:
        language === "uk"
          ? "Лапін Євгеній Олександрович"
          : language === "en"
            ? "Yevhenii Oleksandrovych Lapin"
            : "Лапин Евгений Александрович",
      alternateName: "Kortavyj",
      url: "https://www.istesport.com/history",
      jobTitle: "Founder & Owner of ISTe",
      image: new URL(founderPhoto, SITE_URL).href,
      description:
        content.founder.personDescription,
      sameAs: [
        "https://www.twitch.tv/kortavyj",
        "https://www.youtube.com/@Hell_Hound_Game",
      ],
      worksFor: {
        "@id":
          "https://www.istesport.com/#organization",
      },
      affiliation: {
        "@id":
          "https://www.istesport.com/#organization",
      },
      mainEntityOfPage: {
        "@id":
          "https://www.istesport.com/history#profilepage",
      },
    },
  };
}

function getCoFounderPashaSchema(language) {
  const pages = SEO[language] ?? SEO.uk;
  const url = SITE_URL + "/history/pasha-bas";
  const name = language === "en" ? "Pasha Bas" : "Бас Паша";
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": url + "#profilepage",
    url,
    name: pages.pages["/history/pasha-bas"].title,
    description: pages.pages["/history/pasha-bas"].description,
    inLanguage: language,
    isPartOf: { "@id": SITE_URL + "/#website" },
    publisher: { "@id": SITE_URL + "/#organization" },
    mainEntity: {
      "@type": "Person",
      "@id": url + "#person",
      name,
      url,
      jobTitle: "Co-founder and Competitive Division Lead of ISTe",
      image: SITE_URL + "/images/pasha-bas.webp",
      description: pages.pages["/history/pasha-bas"].description,
      worksFor: { "@id": SITE_URL + "/#organization" },
      mainEntityOfPage: { "@id": url + "#profilepage" }
    },
  };
}

const ROSTER_JSON_LD_ID = "iste-academy-roster-jsonld";

function syncRosterJsonLd(path) {
  const existing = document.getElementById(ROSTER_JSON_LD_ID);
  if (path !== "/team/academy") {
    existing?.remove();
    return;
  }

  const script = existing || document.createElement("script");
  const players = ACADEMY_PLAYERS.map((player, index) => {
    const person = {
      "@type": "Person",
      name: player.realNameUk || player.displayName || player.nickname,
      alternateName: player.nickname,
      description: `ISTe Academy Counter-Strike 2 player — ${player.role || "PLAYER"}`,
      memberOf: { "@id": `${SITE_URL}/#organization` },
      sameAs: [
        player.faceitUrl,
        ...(player.socials || []).map((social) => social.url),
      ].filter(Boolean),
    };
    if (player.portraitUrl && !player.portraitUrl.endsWith(".svg")) {
      person.image = new URL(player.portraitUrl, SITE_URL).href;
    }
    return { "@type": "ListItem", position: index + 1, item: person };
  });

  script.id = ROSTER_JSON_LD_ID;
  script.type = "application/ld+json";
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "ISTe Academy CS2 roster",
    url: `${SITE_URL}/team/academy`,
    itemListElement: players,
  });
  if (!existing) document.head.appendChild(script);
}

function ensureMeta(selector, attributes) {
  let element =
    document.head.querySelector(selector);

  if (!element) {
    element =
      document.createElement("meta");
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(
    ([name, value]) => {
      element.setAttribute(name, value);
    },
  );

  return element;
}

function ensureCanonical() {
  let canonical =
    document.head.querySelector(
      'link[rel="canonical"]',
    );

  if (!canonical) {
    canonical =
      document.createElement("link");
    canonical.setAttribute(
      "rel",
      "canonical",
    );
    document.head.appendChild(canonical);
  }

  return canonical;
}

function normalizePath(pathname) {
  if (pathname === "/") {
    return pathname;
  }

  return pathname.replace(/\/+$/, "");
}

function syncProfileJsonLd(path, language) {
  const existing =
    document.getElementById(
      PROFILE_JSON_LD_ID,
    );

  if (path !== "/history" && path !== "/history/pasha-bas") {
    existing?.remove();
    return;
  }

  const script =
    existing ||
    document.createElement("script");

  script.id = PROFILE_JSON_LD_ID;
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(
    path === "/history" ? getFounderProfileSchema(language) : getCoFounderPashaSchema(language),
  );

  if (!existing) {
    document.head.appendChild(script);
  }
}

export default function SeoManager() {
  const location = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const path = normalizePath(
      location.pathname,
    );

    const content =
      SEO[language] ?? SEO.uk;

    const page = content.pages[path];

    const isPrivate =
      noIndexPaths.has(path) ||
      path.startsWith("/admin/") ||
      path.startsWith("/owner/");

    const isIndexable =
      Boolean(page) && !isPrivate;

    const title =
      page?.title ||
      content.fallback.title;

    const description =
      page?.description ||
      content.fallback.description;

    const canonicalUrl =
      `${SITE_URL}${
        path === "/" ? "/" : path
      }`;

    const robots = isIndexable
      ? "index, follow, max-image-preview:large"
      : "noindex, nofollow, noarchive";

    document.title = title;
    document.documentElement.lang =
      language;

    ensureMeta(
      'meta[name="description"]',
      {
        name: "description",
        content: description,
      },
    );

    ensureMeta(
      'meta[name="robots"]',
      {
        name: "robots",
        content: robots,
      },
    );

    ensureMeta(
      'meta[name="googlebot"]',
      {
        name: "googlebot",
        content: robots,
      },
    );

    ensureMeta(
      'meta[property="og:locale"]',
      {
        property: "og:locale",
        content:
          OG_LOCALE[language] ||
          OG_LOCALE.uk,
      },
    );

    ensureMeta(
      'meta[property="og:title"]',
      {
        property: "og:title",
        content: title,
      },
    );

    ensureMeta(
      'meta[property="og:description"]',
      {
        property: "og:description",
        content: description,
      },
    );

    ensureMeta(
      'meta[property="og:url"]',
      {
        property: "og:url",
        content: canonicalUrl,
      },
    );

    ensureMeta(
      'meta[property="og:image"]',
      {
        property: "og:image",
        content: path === "/history" ? new URL(founderPhoto, SITE_URL).href : path === "/history/pasha-bas" ? SITE_URL + "/images/pasha-bas.webp" : DEFAULT_IMAGE,
      },
    );

    ensureMeta(
      'meta[property="og:type"]',
      {
        property: "og:type",
        content:
          path === "/history" || path === "/history/pasha-bas"
            ? "profile"
            : "website",
      },
    );

    ensureMeta(
      'meta[name="twitter:title"]',
      {
        name: "twitter:title",
        content: title,
      },
    );

    ensureMeta(
      'meta[name="twitter:description"]',
      {
        name: "twitter:description",
        content: description,
      },
    );

    ensureMeta(
      'meta[name="twitter:image"]',
      {
        name: "twitter:image",
        content: path === "/history/pasha-bas" ? SITE_URL + "/images/pasha-bas.webp" : DEFAULT_IMAGE,
      },
    );

    ensureCanonical().setAttribute(
      "href",
      canonicalUrl,
    );

    syncProfileJsonLd(
      path,
      language,
    );
    syncRosterJsonLd(path);
  }, [
    location.pathname,
    language,
  ]);

  return null;
}
