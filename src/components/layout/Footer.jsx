import { Link } from "react-router-dom";

import logo from "../../assets/logos/iste-logo.png";

const brushLogo = "/iste-brush-vector.svg";
import { useLanguage } from "../../i18n/LanguageContext.jsx";

import "./Footer.css";

const footerGroups = [
  {
    titleKey: "footer.navigation",
    links: [
      { labelKey: "footer.home", to: "/" },
      { labelKey: "footer.team", to: "/team" },
      { labelKey: "footer.matches", to: "/matches" },
      { labelKey: "footer.news", to: "/news" },
    ],
  },
  {
    titleKey: "footer.club",
    links: [
      {
        leadership: {
          uk: {
            name: "Бас Паша",
            role: "Співзасновник ISTe",
            direction: "Керівник ігрового напряму",
          },
          ru: {
            name: "Бас Паша",
            role: "Сооснователь ISTe",
            direction: "Руководитель игрового направления",
          },
          en: {
            name: "Pasha Bas",
            role: "ISTe Co-founder",
            direction: "Competitive Division Lead",
          },
        },
        to: "/history/pasha-bas",
      },
      { labelKey: "footer.shop", to: "/shop" },
      { labelKey: "footer.contacts", to: "/contacts" },
      { customLabel: { uk: "Співпраця та партнерство", ru: "Сотрудничество и партнёрство", en: "Business & Partnerships" }, to: "/collaborate" },
    ],
  },
  {
    titleKey: "footer.documents",
    links: [
      { labelKey: "footer.privacy", to: "/privacy" },
      {
        customLabel: {
          uk: "AI та конфіденційність",
          ru: "AI и конфиденциальность",
          en: "AI & Privacy",
        },
        to: "/privacy/ai",
      },
      { labelKey: "footer.terms", to: "/terms" },
      {
        labelKey: "footer.downloadLogo",
        href: logo,
        download: "ISTe-logo.png",
      },
    ],
  },
];

function FooterLink({ item, label, language }) {
  if (item.leadership) {
    const person = item.leadership[language] || item.leadership.uk;
    return (
      <Link className="footer-founder" to={item.to}>
        <span className="footer-founder__name">{person.name}</span>
        <span className="footer-founder__role">{person.role}</span>
        <span className="footer-founder__direction">{person.direction}</span>
      </Link>
    );
  }

  if (item.to) {
    return (
      <Link className="footer-link" to={item.to}>
        {label}
      </Link>
    );
  }

  return (
    <a
      className="footer-link"
      href={item.href}
      download={item.download}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
    >
      {label}
    </a>
  );
}

export default function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="footer-terminal-heading" aria-hidden="true"><span>ISTe / ARENA TERMINAL</span><span>ESPORTS · COMMUNITY · DIGITAL</span></div>
      <div className="footer-shell">
        <div className="footer-primary">
          <div className="footer-brand-column">
            <Link
              className="footer-brand"
              to="/"
              aria-label={t("footer.homeAria")}
            >
              <img src={brushLogo} alt="ISTe" />
            </Link>

            <span className="footer-brand-caption">COMPETITIVE ECOSYSTEM</span>
            <p className="footer-description">
              {t("footer.description")}
            </p>
            <div className="footer-brand-actions">
              <a href="https://discord.gg/AzpCxEgxye" target="_blank" rel="noopener noreferrer" className="footer-action footer-action-primary">{language === "uk" ? "Приєднатися до Discord" : language === "ru" ? "Присоединиться к Discord" : "Join Discord"}</a>
              <Link to="/tournaments" className="footer-action footer-action-secondary">{language === "uk" ? "Турніри ISTe" : language === "ru" ? "Турниры ISTe" : "ISTe Tournaments"}</Link>
            </div>
          </div>

          <div className="footer-navigation">
            {footerGroups.map((group) => {
              const groupTitle = t(group.titleKey);

              return (
                <nav
                  className="footer-group"
                  aria-label={groupTitle}
                  key={group.titleKey}
                >
                  <h2>{groupTitle}</h2>

                  <div className="footer-group-links">
                    {group.links.map((item) => {
                      const label = item.customLabel
                        ? item.customLabel[language] || item.customLabel.uk
                        : item.leadership
                          ? null
                          : t(item.labelKey);

                      const key =
                        item.labelKey ||
                        item.to ||
                        item.href;

                      return (
                        <FooterLink
                          item={item}
                          label={label}
                          language={language}
                          key={key}
                        />
                      );
                    })}
                  </div>
                </nav>
              );
            })}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <strong className="footer-copyright-line">
            © 2026 ISTesport
          </strong>

          <span className="footer-bottom-tag" aria-hidden="true">BEYOND THE GAME</span>
          <a
            className="footer-email"
            href="mailto:istesport.official@gmail.com"
          >
            istesport.official@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
