const aclLicense = "https://creativecommons.org/licenses/by/4.0/";
const cc0License = "https://creativecommons.org/publicdomain/zero/1.0/";

function reusableLicense(value) {
  const url = URL.parse(value ?? "");
  const byVersion = url?.pathname.match(/^\/licenses\/by\/(\d+\.\d+)(?:\/|$)/)?.[1];
  if (url?.hostname !== "creativecommons.org") return undefined;
  if (byVersion) return `https://creativecommons.org/licenses/by/${byVersion}/`;
  if (url.pathname.startsWith("/publicdomain/zero/1.0/")) return cc0License;
  return undefined;
}

async function fetchMetadata(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(8_000) });
  if (!response.ok) throw new Error(`HTTP ${response.status} from ${new URL(url).hostname}`);
  return response.json();
}

async function abstractLicense(work) {
  const location = work.primary_location;
  if (location?.license === "cc0") return cc0License;
  if (location?.license !== "cc-by") return undefined;

  const doi = URL.parse(location.doi ?? work.doi ?? "");
  if (doi?.hostname !== "doi.org" || !doi.pathname.startsWith("/10.")) return undefined;

  // ACL applies CC BY 4.0 to its own Anthology proceedings from 2016 onward.
  if (doi.pathname.startsWith("/10.18653/") && Number(work.publication_date.slice(0, 4)) >= 2016) {
    return aclLicense;
  }

  const encodedDoi = encodeURIComponent(doi.pathname.slice(1));
  if (doi.pathname.startsWith("/10.48550/")) {
    const record = await fetchMetadata(`https://api.datacite.org/dois/${encodedDoi}`);
    return record.data?.attributes?.rightsList?.map((right) => reusableLicense(right.rightsUri)).find(Boolean);
  }

  const version = { publishedVersion: "vor", acceptedVersion: "am", submittedVersion: "smur" }[location.version];
  if (!version) return undefined;
  const record = await fetchMetadata(`https://api.crossref.org/works/${encodedDoi}`);
  return record.message?.license
    ?.filter((license) => license["content-version"] === version && Date.parse(license.start?.["date-time"]) <= Date.now())
    .map((license) => reusableLicense(license.URL)).find(Boolean);
}

function decodeAbstract(index) {
  if (!index || typeof index !== "object") return undefined;
  const words = Object.entries(index).flatMap(([word, positions]) => positions.map((position) => ({ word, position })));
  words.sort((left, right) => left.position - right.position);
  if (words.length === 0 || words.some(({ position }, index) => position !== index)) return undefined;
  return words.map(({ word }) => word).join(" ");
}

export async function importAbstract(publication, work) {
  const abstractSource = { url: publication.url };
  try {
    const abstract = decodeAbstract(work.abstract_inverted_index);
    const licenseUrl = abstract && await abstractLicense(work);
    if (licenseUrl) return { abstract, abstractSource: { ...abstractSource, licenseUrl } };
  } catch (error) {
    console.warn(`Abstract lookup for ${publication.id} failed: ${error.message}`);
  }
  return { abstractSource };
}
