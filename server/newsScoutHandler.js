import { timingSafeEqual } from "node:crypto";

import { guardRequest } from "./apiLib/requestGuard.js";
import { requireAdminOrOwner } from "./apiLib/ownerRequest.js";
import { getSupabaseAdminClient } from "./lib/supabaseAdmin.js";
import { createIsteNewsDrafts } from "./lib/newsScout.js";

const FACEIT_STATS_URL = "https://raw.githubusercontent.com/Kortavyj/ISTe/main/public/data/faceit-stats.json";

function reply(response, code, body) {
  response.setHeader("Cache-Control", "private, no-store");
  return response.status(code).json(body);
}

function cronAuthorized(request) {
  const key = process.env.CRON_SECRET?.trim() || "";
  const header = request.headers?.authorization || "";
  const expected = "Bearer " + key;
  if (key.length < 32 || header.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(header), Buffer.from(expected));
}

async function fetchStats() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(FACEIT_STATS_URL, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
      cache: "no-store",
    });
    if (!response.ok) throw new Error("FACEIT_STATS_SOURCE_" + response.status);
    const text = await response.text();
    if (text.length > 1_500_000) throw new Error("FACEIT_STATS_TOO_LARGE");
    return JSON.parse(text);
  } finally {
    clearTimeout(timeout);
  }
}

export async function scanNewsOnce() {
  const source = await fetchStats();
  const selection = createIsteNewsDrafts(source);

  const client = getSupabaseAdminClient();
  const { data: ownerRows, error: ownerError } = await client
    .from("user_roles")
    .select("user_id")
    .eq("role", "owner")
    .eq("is_blocked", false)
    .limit(2);
  if (ownerError || ownerRows?.length !== 1) throw new Error("NEWS_SCOUT_OWNER_UNAVAILABLE");
  const ownerId = ownerRows[0].user_id;

  const { data: existingRows, error: existingError } = await client
    .from("news_posts")
    .select("slug,title,content,created_at")
    .order("created_at", { ascending: false })
    .limit(150);
  if (existingError) throw new Error("NEWS_SCOUT_EXISTING_LOOKUP_FAILED");

  const seenSlugs = new Set((existingRows || []).map(row => row.slug));
  const existingText = (existingRows || []).map(row => String(row.content || "")).join("\n");
  let created = 0;
  let skipped = 0;

  for (const draft of selection.drafts) {
    const [year, month, day] = draft.eventDay.split("-");
    const dottedDate = day + "." + month + "." + year;
    const isCoveredInEditorial = (existingRows || []).some(row => {
      const text = String(row.title || "") + " " + String(row.content || "");
      const lower = text.toLocaleLowerCase("uk-UA");
      const opponentFound = lower.includes(draft.opponent.toLocaleLowerCase("uk-UA"));
      const dateFound = text.includes(dottedDate) || text.includes(draft.eventDay);
      const season = draft.competition.match(/S(\d{2})/i);
      const seasonFound = season
        ? (lower.includes("s" + season[1]) || lower.includes("season " + Number(season[1])))
        : lower.includes("esea");
      return opponentFound && dateFound && seasonFound;
    });
    if (seenSlugs.has(draft.slug) || draft.matchIds.some(id => existingText.includes(id)) || isCoveredInEditorial) {
      skipped++;
      continue;
    }
    const { matchIds: _matchIds, eventDay: _eventDay, opponent: _opponent, competition: _competition, ...payload } = draft;
    const { error } = await client.from("news_posts").insert({
      ...payload,
      author_id: ownerId,
      updated_by: ownerId,
      published_at: null,
    });
    if (error) {
      if (error.code === "23505") {
        skipped++;
        continue;
      }
      throw new Error("NEWS_SCOUT_DRAFT_SAVE_FAILED");
    }
    seenSlugs.add(draft.slug);
    created++;
  }

  return {
    source: "FACEIT",
    sourceUpdatedAt: selection.sourceUpdatedAt,
    eligibleMatches: selection.eligibleMatches,
    candidateGroups: selection.candidateGroups,
    createdDrafts: created,
    existingSkipped: skipped,
    published: 0,
  };
}

export default async function handleNewsScout(request, response) {
  if (request.method === "GET") {
    if (!process.env.CRON_SECRET || process.env.CRON_SECRET.length < 32) {
      return reply(response, 503, { ok: false, error: "NEWS_SCOUT_DISABLED" });
    }
    if (!cronAuthorized(request)) {
      return reply(response, 401, { ok: false, error: "UNAUTHORIZED" });
    }
  } else if (request.method === "POST") {
    const guard = guardRequest(request, {
      methods: ["POST"], requireJson: true, requireOrigin: true, maxBodyBytes: 2048,
    });
    if (!guard.ok) return reply(response, guard.status, { ok: false, error: guard.error });
    const account = await requireAdminOrOwner(request, response);
    if (!account.ok) {
      return reply(response, account.status, { ok: false, error: account.error });
    }
  } else {
    response.setHeader("Allow", "GET, POST");
    return reply(response, 405, { ok: false, error: "METHOD_NOT_ALLOWED" });
  }

  try {
    const result = await scanNewsOnce();
    return reply(response, 200, { ok: true, ...result });
  } catch (error) {
    const known = new Set(["ISTE_TEAM_ID_MISMATCH","STALE_FACEIT_SOURCE","NEWS_SCOUT_OWNER_UNAVAILABLE","NEWS_SCOUT_EXISTING_LOOKUP_FAILED","NEWS_SCOUT_DRAFT_SAVE_FAILED"]);
    const code = known.has(error?.message) ? error.message : "NEWS_SCOUT_FAILED";
    console.error("ISTe news scout:", code);
    return reply(response, 502, { ok: false, error: code });
  }
}
