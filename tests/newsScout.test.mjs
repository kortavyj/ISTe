import assert from "node:assert/strict";
import test from "node:test";

import {
  ISTE_FACEIT_TEAM_ID,
  createIsteNewsDrafts,
  isVerifiedIsteTournamentMatch,
} from "../server/lib/newsScout.js";

const NOW = Date.parse("2026-12-19T09:00:00.000Z");
const match = (id, date, result, scores, competition = "S59 EU Open10 B - Playoffs") => ({
  matchId: id,
  status: "finished",
  result,
  finishedAt: date,
  competitionName: competition,
  ownTeam: { name: "ISTe", score: scores[0] },
  opponent: { name: "wczutkaTV", score: scores[1] },
  faceitUrl: "https://www.faceit.com/ru/cs2/room/" + id,
});

const makePayload = matches => ({
  teamId: ISTE_FACEIT_TEAM_ID,
  gameId: "cs2",
  updatedAt: "2026-12-19T08:45:00.000Z",
  teamMatches: matches,
});

test("only finished ISTe tournament matches are eligible", () => {
  const eligible = match("1-aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa", "2026-12-18T19:00:00Z", "win", [13, 11]);
  assert.equal(isVerifiedIsteTournamentMatch(eligible, NOW), true);
  assert.equal(isVerifiedIsteTournamentMatch({ ...eligible, ownTeam: { name: "team_VALAF", score: 13 } }, NOW), false);
  assert.equal(isVerifiedIsteTournamentMatch({ ...eligible, competitionName: "Europe 5v5 Queue" }, NOW), false);
  assert.equal(isVerifiedIsteTournamentMatch({ ...eligible, status: "ongoing" }, NOW), false);
  assert.equal(isVerifiedIsteTournamentMatch({ ...eligible, ownTeam: { name: "ISTe", score: 8 } }, NOW), false);
  assert.equal(isVerifiedIsteTournamentMatch({ ...eligible, faceitUrl: "https://example.com/room/1-aaa" }, NOW), false);
});

test("verified FACEIT cards become factual Ukrainian drafts, grouped by day/opponent", () => {
  const first = match("1-bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb", "2026-12-18T18:00:00Z", "win", [13, 11]);
  const second = match("1-cccccccc-cccc-cccc-cccc-cccccccccccc", "2026-12-18T19:00:00Z", "win", [13, 8]);
  const selection = createIsteNewsDrafts(makePayload([first, second, first]), { nowMs: NOW });
  assert.equal(selection.eligibleMatches, 2);
  assert.equal(selection.candidateGroups, 1);
  assert.equal(selection.drafts.length, 1);
  assert.equal(selection.drafts[0].status, "draft");
  assert.equal(selection.drafts[0].is_featured, false);
  assert.match(selection.drafts[0].title, /ISTe перемогла/);
  assert.match(selection.drafts[0].content, /2:0 за картами/);
  assert.match(selection.drafts[0].content, /Автоматично підготовлено/);
  assert.deepEqual(selection.drafts[0].matchIds, [first.matchId, second.matchId]);
  assert.deepEqual(createIsteNewsDrafts(makePayload([second, first]), { nowMs: NOW }).drafts[0].slug, selection.drafts[0].slug);
});

test("rejects mismatched or stale source and never includes old matches", () => {
  const recent = match("1-dddddddd-dddd-dddd-dddd-dddddddddddd", "2026-12-18T20:00:00Z", "loss", [11, 13]);
  const old = match("1-eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee", "2026-11-18T20:00:00Z", "win", [13, 9]);
  assert.equal(createIsteNewsDrafts(makePayload([recent, old]), { nowMs: NOW }).drafts.length, 1);
  assert.throws(() => createIsteNewsDrafts({ ...makePayload([recent]), teamId: "fake" }, { nowMs: NOW }), /ISTE_TEAM_ID_MISMATCH/);
  assert.throws(() => createIsteNewsDrafts({ ...makePayload([recent]), updatedAt: "2026-12-01T00:00:00Z" }, { nowMs: NOW }), /STALE_FACEIT_SOURCE/);
});

test("never writes directly and caps generated drafts per scan", () => {
  const rows = Array.from({ length: 10 }, (_, i) => ({
    ...match("1-" + String(i).padStart(8,"0") + "-bbbb-cccc-dddd-eeeeeeeeeeee", "2026-12-18T19:00:00Z", "win", [13, 9]),
    opponent: { name: "Opponent " + i, score: 9 },
  }));
  const result = createIsteNewsDrafts(makePayload(rows), { nowMs: NOW });
  assert.equal(result.eligibleMatches, 10);
  assert.equal(result.candidateGroups, 10);
  assert.equal(result.drafts.length, 3);
  assert.ok(result.drafts.every(d => d.status === "draft"));
});
