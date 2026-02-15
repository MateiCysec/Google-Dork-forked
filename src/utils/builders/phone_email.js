import { generatePhoneVariations, generateEmailVariations } from "../variations";

export function buildPhoneQueries(input) {
  const vars = generatePhoneVariations(input);
  const joined = vars.slice(0, 6).join(" OR ");

  return [
    {
      label: "General Phone Search",
      query: `intext:(${joined})`,
      description: "Search across all indexed pages for phone number variations",
    },
    {
      label: "Phone in Contact/Directory Pages",
      query: `(${joined}) (intitle:"contact" OR intitle:"directory" OR intitle:"phone" OR intitle:"staff")`,
      description: "Target contact pages, directories, and staff listings",
    },
    {
      label: "Phone in Documents",
      query: `(${joined}) (filetype:pdf OR filetype:doc OR filetype:xlsx OR filetype:csv)`,
      description: "Find phone numbers in uploaded documents",
    },
    {
      label: "Phone on Social Media",
      query: `(${joined}) (site:facebook.com OR site:linkedin.com OR site:twitter.com)`,
      description: "Search social media platforms for this number",
    },
    {
      label: "Reverse Phone Lookup Sites",
      query: `(${joined}) (site:truecaller.com OR site:whocalledme.com OR site:whitepages.com OR site:sync.me)`,
      description: "Check reverse lookup databases",
    },
    {
      label: "Phone in Paste Sites / Leaks",
      query: `(${joined}) (site:pastebin.com OR site:ghostbin.com OR site:justpaste.it)`,
      description: "Search paste sites for exposed data",
    },
  ];
}

export function buildEmailQueries(input) {
  const primary = `"${input}"`;
  const local = input.split("@")[0];

  return [
    {
      label: "General Email Search",
      query: `intext:${primary}`,
      description: "Search all indexed pages for this email address",
    },
    {
      label: "Email on Social Media",
      query: `${primary} (site:facebook.com OR site:twitter.com OR site:linkedin.com OR site:instagram.com OR site:github.com)`,
      description: "Find social profiles linked to this email",
    },
    {
      label: "Email in Documents",
      query: `${primary} (filetype:pdf OR filetype:doc OR filetype:xlsx OR filetype:csv)`,
      description: "Find documents containing this email",
    },
    {
      label: "Email in Paste Sites",
      query: `${primary} (site:pastebin.com OR site:justpaste.it OR site:ghostbin.com)`,
      description: "Check paste sites for data exposures",
    },
    {
      label: "Email Username Cross-Reference",
      query: `intext:"${local}" (site:facebook.com OR site:twitter.com OR site:instagram.com OR site:reddit.com OR site:github.com)`,
      description: "Search social media for the email's username portion",
    },
    {
      label: "Associated Accounts & Registrations",
      query: `${primary} (intitle:"profile" OR intitle:"account" OR intitle:"member" OR intitle:"user")`,
      description: "Find account registrations and profiles",
    },
  ];
}