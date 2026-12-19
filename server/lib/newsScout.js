import { createHash } from "node:crypto";

export const ISTE_FACEIT_TEAM_ID = "fe19e71d-c974-404c-a038-beb9a578fb61";
const MAX_SOURCE_AGE_MS = 48 * 60 * 60 * 1000;
const MAX_LOOKBACK_MS = 8 * 24 * 60 * 60 * 1000;
const MAX_DRAFTS_PER_RUN = 3;

function cleanText(input, length = 100) {
  return String(input ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, length);
}

function dateValue(input) {
  const result = Date.parse(String(input ?? ""));
  return Number.isFinite(result) ? result : NaN;
}

function validFaceitRoom(match) {
  if (!match?.matchId || !/^[a-z0-9-]{12,80}$/i.test(String(match.matchId))) return null;
  const fallback = "https://www.faceit.com/ru/cs2/room/" + encodeURIComponent(match.matchId);
  try {
    const address = new URL(match.faceitUrl || fallback);
    if (address.protocol !== "https:" || !["www.faceit.com", "faceit.com"].includes(address.hostname)) return null;
    if (!address.pathname.includes("/room/")) return null;
    return address.toString();
  } catch {
    return null;
  }
}

export function isVerifiedIsteTournamentMatch(match, nowMs, lookbackMs = MAX_LOOKBACK_MS) {
  const date = dateValue(match?.finishedAt);
  const competition = cleanText(match?.competitionName);
  const ownName = cleanText(match?.ownTeam?.name).toLowerCase();
  const opponent = cleanText(match?.opponent?.name);
  const ownScore = match?.ownTeam?.score;
  const rivalScore = match?.opponent?.score;
  return Boolean(
    match?.status === "finished" &&
    ["win", "loss"].includes(match?.result) &&
    ownName === "iste" &&
    /(?:\besea\b|\bs\d{2}\s+(?:eu|na)\b)/i.test(competition) &&
    !/(?:5v5 queue|matchmaking)/i.test(competition) &&
    opponent && opponent.toLowerCase() !== "iste" &&
    !/^соперник не определён$/i.test(opponent) &&
    Number.isInteger(ownScore) && Number.isInteger(rivalScore) &&
    ownScore >= 0 && rivalScore >= 0 && ownScore <= 60 && rivalScore <= 60 &&
    (match.result === "win" ? ownScore > rivalScore : ownScore < rivalScore) &&
    Number.isFinite(date) && date <= nowMs && date >= nowMs - lookbackMs &&
    Boolean(validFaceitRoom(match))
  );
}

function formatCompetition(raw) {
  return cleanText(raw, 100);
}

function buildDraft(group, key) {
  const matches = [...group].sort((a, b) => dateValue(a.finishedAt) - dateValue(b.finishedAt));
  const first = matches[0];
  const opponent = cleanText(first.opponent.name, 65);
  const competition = formatCompetition(first.competitionName);
  const mapWins = matches.filter(match => match.result === "win").length;
  const mapLosses = matches.length - mapWins;
  const result = mapWins > mapLosses ? "перемогла" : mapWins < mapLosses ? "поступилася" : "зіграла";
  const date = new Date(first.finishedAt).toLocaleDateString("uk-UA", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" }).replace(/\s*р\.$/, " року");
  const mapScore = matches.length > 1 ? String(mapWins) + ":" + String(mapLosses) + " за картами" : String(first.ownTeam.score) + ":" + String(first.opponent.score) + " на карті";
  const headline = result === "зіграла"
    ? "ISTe провела матчі проти " + opponent + " у " + competition
    : "ISTe " + result + " " + opponent + " у " + competition;
  const title = headline.slice(0, 155);
  const excerpt = (
    "За даними FACEIT, " + date + " ISTe " +
    (result === "зіграла" ? "зіграла проти " : result + " команду ") +
    opponent + " у " + competition + ". Результат: " + mapScore + "."
  ).slice(0, 310);
  const scoreLines = matches.map((match, index) =>
    String(index + 1) + ". ISTe " + match.ownTeam.score + ":" + match.opponent.score +
    " " + opponent + " — " + validFaceitRoom(match)
  );
  const content = [
    headline + ".",
    "",
    "Дата: " + date + ".",
    "Змагання: " + competition + ".",
    "Суперник: " + opponent + ".",
    "Результат: " + mapScore + ".",
    "",
    "Результати карт та посилання на офіційні матчі FACEIT:",
    ...scoreLines,
    "",
    "Матеріал автоматично підготовлено за результатами FACEIT. Перед публікацією редакція ISTesport перевіряє формат протистояння, стадію турніру та остаточний підсумок серії. Цей текст не підтверджує перемогу в усьому турнірі.",
  ].join("\n");
  const suffix = createHash("sha256").update(key).digest("hex").slice(0, 14);
  const slug = "iste-faceit-" + new Date(first.finishedAt).toISOString().slice(0, 10) + "-" + suffix;
  return { title, slug, excerpt, content, category: "Матчі", status: "draft", is_featured: false, cover_url: null, eventDay: new Date(first.finishedAt).toISOString().slice(0, 10), opponent, competition, matchIds: matches.map(match => String(match.matchId)) };
}

export function createIsteNewsDrafts(payload, options = {}) {
  const nowMs = Number.isFinite(options.nowMs) ? options.nowMs : Date.now();
  const lookbackMs = Math.min(MAX_LOOKBACK_MS, Math.max(60_000, Number(options.lookbackMs) || MAX_LOOKBACK_MS));
  if (payload?.teamId !== ISTE_FACEIT_TEAM_ID || payload?.gameId !== "cs2") {
    throw new Error("ISTE_TEAM_ID_MISMATCH");
  }
  const updatedAt = dateValue(payload.updatedAt);
  if (!Number.isFinite(updatedAt) || updatedAt > nowMs + 5 * 60_000 || updatedAt < nowMs - MAX_SOURCE_AGE_MS) {
    throw new Error("STALE_FACEIT_SOURCE");
  }
  const rows = Array.isArray(payload.teamMatches) ? payload.teamMatches : [];
  const groups = new Map();
  const seenMatches = new Set();
  for (const match of rows.slice(0, 500)) {
    if (!isVerifiedIsteTournamentMatch(match, nowMs, lookbackMs)) continue;
    if (seenMatches.has(String(match.matchId))) continue;
    seenMatches.add(String(match.matchId));
    const day = new Date(match.finishedAt).toISOString().slice(0, 10);
    const key = [day, cleanText(match.competitionName).toLowerCase(), cleanText(match.opponent.name).toLowerCase()].join("|");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(match);
  }
  const sorted = [...groups.entries()]
    .sort((a, b) => Math.max(...b[1].map(m => dateValue(m.finishedAt))) - Math.max(...a[1].map(m => dateValue(m.finishedAt))));
  return {
    sourceUpdatedAt: payload.updatedAt,
    eligibleMatches: seenMatches.size,
    candidateGroups: sorted.length,
    drafts: sorted.slice(0, MAX_DRAFTS_PER_RUN).map(([key, matches]) => buildDraft(matches, key)),
  };
}
