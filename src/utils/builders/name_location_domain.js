import { SOCIAL_PLATFORMS } from "../../data/constants";
import { generateNameVariations, generateLocationVariations } from "../variations";

export function buildNameQueries(input) {
  const vars = generateNameVariations(input);
  const joined = vars.slice(0, 5).join(" OR ");
  const usernameVars = vars
    .filter((v) => !v.includes(" ") || v.includes("_") || v.includes("."))
    .slice(0, 4)
    .join(" OR ");

  return [
    {
      label: "General Name Search",
      query: `intext:(${joined})`,
      description: "Broad search across all pages for name variations",
    },
    {
      label: "Social Media Profiles",
      query: `(${joined}) (site:facebook.com OR site:instagram.com OR site:twitter.com OR site:x.com OR site:linkedin.com OR site:tiktok.com)`,
      description: "Find social media profiles matching this name",
    },
    {
      label: "Professional Profiles",
      query: `(${joined}) (site:linkedin.com OR site:github.com OR site:about.me OR site:crunchbase.com)`,
      description: "Search professional networking sites",
    },
    {
      label: "Forum & Community Activity",
      query: `(${joined}) (site:reddit.com OR site:quora.com OR site:stackoverflow.com OR site:medium.com)`,
      description: "Find forum posts and community activity",
    },
    {
      label: "Public Records & News",
      query: `(${joined}) (intitle:"public record" OR intitle:"court" OR intitle:"arrest" OR site:newspapers.com)`,
      description: "Search public records and news mentions",
    },
    {
      label: "Name in Documents",
      query: `(${joined}) (filetype:pdf OR filetype:doc OR filetype:xlsx)`,
      description: "Find documents containing this name",
    },
    {
      label: "Username Variations",
      query: `intext:(${usernameVars})`,
      description: "Search for likely username patterns derived from name",
    },
  ];
}

export function buildLocationQueries(input) {
  const p = `"${input}"`;
  return [
    { label: "General Location Search", query: `intext:${p}`, description: "Broad search for mentions of this location" },
    { label: "Location in Maps & Geo", query: `${p} (site:maps.google.com OR site:openstreetmap.org OR site:waze.com)`, description: "Search mapping services" },
    { label: "Businesses & POIs", query: `${p} (intitle:"business" OR intitle:"restaurant" OR intitle:"hotel" OR intitle:"review")`, description: "Find businesses and points of interest" },
    { label: "Social Media Posts", query: `${p} (site:instagram.com OR site:twitter.com OR site:facebook.com OR site:tiktok.com)`, description: "Find social media posts mentioning this location" },
    { label: "News from Location", query: `${p} (site:news.google.com OR intitle:"news" OR intitle:"report")`, description: "Find news articles about this location" },
    { label: "Location Images & Media", query: `${p} (site:flickr.com OR site:imgur.com OR site:500px.com)`, description: "Find photos and media from this location" },
    { label: "Property & Address Records", query: `${p} (intitle:"property" OR intitle:"address" OR intitle:"real estate" OR site:zillow.com OR site:realtor.com)`, description: "Search property and address databases" },
  ];
}

export function buildUsernameQueries(input) {
  const u = input.replace(/^@/, "");
  const queries = [
    { label: "General Username Search", query: `intext:"${u}" OR inurl:"${u}"`, description: "Broad search for this username across the web" },
  ];
  for (const pl of SOCIAL_PLATFORMS) {
    queries.push({ label: pl.name, query: `site:${pl.domain} "${u}"`, description: `Search ${pl.name} for this username`, platform: pl.name });
  }
  queries.push(
    { label: "Forum & Community Profiles", query: `"${u}" (site:reddit.com OR site:quora.com OR site:stackoverflow.com OR site:hackernews.com OR site:medium.com)`, description: "Find forum and community profiles" },
    { label: "Gaming Profiles", query: `"${u}" (site:steamcommunity.com OR site:xbox.com OR site:playstation.com OR site:twitch.tv)`, description: "Search gaming platforms" },
    { label: "Username in Paste/Leak Sites", query: `"${u}" (site:pastebin.com OR site:justpaste.it)`, description: "Check paste sites for exposed data" },
  );
  return queries;
}

export function buildDomainQueries(input) {
  return [
    { label: "Pages on Domain", query: `site:${input}`, description: "All indexed pages on this domain" },
    { label: "Subdomains", query: `site:*.${input} -www`, description: "Discover subdomains" },
    { label: "Exposed Files", query: `site:${input} (filetype:pdf OR filetype:doc OR filetype:xlsx OR filetype:sql OR filetype:env OR filetype:log)`, description: "Find exposed documents and sensitive files" },
    { label: "Login & Admin Pages", query: `site:${input} (inurl:admin OR inurl:login OR inurl:dashboard OR inurl:portal OR intitle:"admin")`, description: "Discover login and admin panels" },
    { label: "Exposed Directories", query: `site:${input} intitle:"index of"`, description: "Find open directory listings" },
    { label: "Error Pages & Debug Info", query: `site:${input} (intitle:"error" OR intitle:"exception" OR intext:"stack trace" OR intext:"debug")`, description: "Find error pages that may leak info" },
    { label: "Mentions Elsewhere", query: `"${input}" -site:${input}`, description: "Find mentions of this domain on other sites" },
  ];
}