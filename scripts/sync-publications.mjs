import { readFile, writeFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import { MEMBERS } from "../app/people/members.ts";
import { PREPRINTS, PUBLICATIONS } from "../app/publications/archive.ts";
import { importAbstract } from "./publication-abstracts.mjs";

const reviewedFile = new URL("../app/publications/reviewed.json", import.meta.url);
const defaultSince = "2026-01-01";
const pageSize = 100;
const workFields = [
  "id", "title", "doi", "type", "publication_date", "publication_date_precision", "authorships",
  "primary_location", "locations", "is_retracted", "abstract_inverted_index",
];

function cleanText(value = "") {
  return (value ?? "")
    .replace(/\\(?:mathcal|mathrm|textbf|textit|texttt)\{([^{}]*)\}/g, "$1")
    .replace(/\\log\b/g, "log")
    .replace(/\$([^$]+)\$/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function titleKey(title) {
  return cleanText(title)
    .replace(/&amp;/g, "&")
    .normalize("NFKD")
    .toLowerCase()
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]/gu, "");
}

function paperId(value) {
  if (!value) return null;

  const url = URL.parse(value);
  if (!url || !["http:", "https:"].includes(url.protocol)) return null;

  const { hostname, pathname, searchParams } = url;
  if (hostname === "arxiv.org" || hostname === "export.arxiv.org") {
    const id = pathname.match(/^\/(?:abs|pdf|html)\/((?:[a-z.-]+\/\d{7})|(?:\d{4}\.\d{4,5}))(?:v\d+)?(?:\.pdf)?$/i)?.[1];
    return id ? `arxiv:${id.toLowerCase()}` : null;
  }
  if (hostname === "doi.org" || hostname === "dx.doi.org") {
    const doi = pathname.slice(1).toLowerCase();
    return doi.startsWith("10.48550/arxiv.")
      ? `arxiv:${doi.slice("10.48550/arxiv.".length).replace(/v\d+$/, "")}`
      : `doi:${doi}`;
  }
  if (hostname === "openreview.net" && searchParams.has("id")) {
    return `openreview:${searchParams.get("id")}`;
  }
  return `url:${hostname}${pathname.replace(/\/$/, "")}${url.search}`;
}

function indexLegacy(entry, kind) {
  const title = entry.citation.match(/<u>(.*?)<\/u>/)?.[1];
  const urls = Array.from(entry.citation.matchAll(/href="([^"]+)"/g), (match) => match[1]);
  const byline = entry.citation.split(/\(\d{4}\)/, 1)[0].replace(/<[^>]+>/g, "");
  return { title, kind, byline: titleKey(byline), sourceIds: urls.map(paperId).filter(Boolean) };
}

function samePaper(left, right) {
  if (left.sourceIds.some((id) => right.sourceIds.includes(id))) return true;
  if (!right.title || titleKey(left.title) !== titleKey(right.title)) return false;

  const authorNames = left.authors.map((author) => titleKey(author.name));
  return right.authors
    ? right.authors.some((author) => authorNames.includes(titleKey(author.name)))
    : authorNames.some((name) => name && right.byline.includes(name));
}

function toPublication(work, members) {
  if (work.is_retracted !== false || !/^https:\/\/openalex\.org\/W\d+$/.test(work.id)) return null;
  if (!["article", "conference-paper", "preprint"].includes(work.type)) return null;
  const date = work.publication_date;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;

  const precision = { day: 10, month: 7, year: 4 }[work.publication_date_precision] ?? 4;
  const isEligible = (member) => !member.joinedOn || date.slice(0, precision) >= member.joinedOn.slice(0, precision);

  const matchedMembers = work.authorships
    .map(({ author }) => members.get(author?.id))
    .filter((member) => member && isEligible(member));
  if (matchedMembers.length === 0) return null;

  const title = cleanText(work.title);
  const kind = work.type === "preprint" ? "preprint" : "publication";
  const location = work.primary_location;
  const authors = work.authorships.map(({ author, raw_author_name }) => ({
    name: cleanText(author?.display_name || raw_author_name),
    member: matchedMembers.some((person) => `https://openalex.org/${person.openAlexAuthorId}` === author?.id),
  }));
  const sourceIds = [...new Set([
    work.id, work.doi, ...work.locations.flatMap((entry) => [entry.doi, entry.landing_page_url]),
  ].map(paperId).filter(Boolean))].sort();
  const arxiv = sourceIds.find((id) => id.startsWith("arxiv:"));
  const url = kind === "preprint" && arxiv
    ? `https://arxiv.org/abs/${arxiv.slice("arxiv:".length)}`
    : [work.doi, location?.landing_page_url, work.id].find((value) => URL.parse(value ?? "")?.protocol === "https:");

  if (!title || authors.some((author) => !author.name)) return null;
  return {
    id: work.id.split("/").at(-1), title, authors, date, url,
    venue: cleanText(location?.source?.display_name) || null, kind, sourceIds,
  };
}

async function fetchWorks(authorIds, since) {
  const url = new URL("https://api.openalex.org/works");
  url.searchParams.set("filter", `authorships.author.id:${authorIds.join("|")},from_publication_date:${since}`);
  url.searchParams.set("select", workFields.join(","));
  url.searchParams.set("per_page", String(pageSize));
  url.searchParams.set("sort", "publication_date:desc");
  const headers = { Accept: "application/json" };
  if (process.env.OPENALEX_API_KEY) headers.Authorization = `Bearer ${process.env.OPENALEX_API_KEY}`;

  const works = [];
  for (let page = 1; ; page++) {
    url.searchParams.set("page", String(page));
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(20_000) });
    if (!response.ok) throw new Error(`OpenAlex returned HTTP ${response.status} on page ${page}.`);

    const result = await response.json();
    if (!Array.isArray(result.results) || !Number.isInteger(result.meta?.count)) {
      throw new Error(`OpenAlex returned an unexpected result on page ${page}.`);
    }
    works.push(...result.results);
    if (page * pageSize >= result.meta.count) return works;
    if (result.results.length === 0) throw new Error(`OpenAlex returned an empty page at ${page}.`);
  }
}

async function main() {
  const { values } = parseArgs({ options: {
    since: { type: "string", default: defaultSince },
    propose: { type: "boolean", default: false },
  } });
  const { since, propose } = values;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(since) || Number.isNaN(Date.parse(since))
    || new Date(since).toISOString().slice(0, 10) !== since) {
    throw new Error("Use --since with a date in YYYY-MM-DD format.");
  }

  const roster = MEMBERS.filter((member) => member.openAlexAuthorId);
  const authorIds = roster.map((member) => member.openAlexAuthorId);
  const members = new Map(roster.map((member) => [`https://openalex.org/${member.openAlexAuthorId}`, member]));
  if (members.size === 0) throw new Error("Add an OpenAlex author ID to the current-member roster.");

  const reviewed = JSON.parse(await readFile(reviewedFile, "utf8"));
  const existing = [
    ...PUBLICATIONS.map((entry) => indexLegacy(entry, "publication")),
    ...PREPRINTS.map((entry) => indexLegacy(entry, "preprint")),
    ...reviewed.publications,
  ];
  const works = await fetchWorks(authorIds, since);
  const candidates = works.map((work) => toPublication(work, members)).filter(Boolean)
    .filter((work) => !reviewed.ignoredOpenAlexIds.includes(work.id))
    .sort((left, right) => right.kind.localeCompare(left.kind) || right.date.localeCompare(left.date) || left.id.localeCompare(right.id));

  const additions = [];
  const alreadyListed = [];
  const possibleUpgrades = [];
  for (const candidate of candidates) {
    const matches = existing.filter((entry) => samePaper(candidate, entry));
    if (matches.length > 0) {
      if (candidate.kind === "publication" && matches.every((entry) => entry.kind === "preprint")) {
        possibleUpgrades.push(candidate);
      } else {
        alreadyListed.push(candidate);
      }
    } else if (!additions.some((entry) => samePaper(candidate, entry))) {
      additions.push(candidate);
    }
  }

  const worksById = new Map(works.map((work) => [work.id.split("/").at(-1), work]));
  const proposals = await Promise.all(additions.map(async (entry) => ({
    ...entry,
    ...await importAbstract(entry, worksById.get(entry.id)),
  })));
  const abstractCount = proposals.filter((entry) => entry.abstract).length;

  console.log(`Scanned ${works.length} OpenAlex records since ${since} for ${roster.length}/${MEMBERS.length} current members.`);
  console.log(`${additions.length} proposed additions, ${alreadyListed.length} already listed, ${possibleUpgrades.length} possible preprint upgrades.`);
  console.log(`Imported ${abstractCount} abstracts and added source links for ${proposals.length - abstractCount} other proposals.`);
  for (const [label, entries] of [["Add", additions], ["Already listed", alreadyListed], ["Verify preprint upgrade", possibleUpgrades]]) {
    for (const entry of entries) {
      const names = entry.authors.filter((author) => author.member).map((author) => author.name);
      console.log(`${label} [${entry.id}]: ${entry.title} (${names.join(", ")})\n  ${entry.url}`);
    }
  }
  if (!propose || additions.length === 0) return;

  reviewed.publications.push(...proposals);
  reviewed.publications.sort((left, right) => right.date.localeCompare(left.date) || left.id.localeCompare(right.id));
  await writeFile(reviewedFile, `${JSON.stringify(reviewed, null, 2)}\n`);
  console.log("Wrote the proposed entries to app/publications/reviewed.json for review.");
}

main().catch((error) => {
  console.error(`Publication sync failed: ${error.message}`);
  process.exitCode = 1;
});
