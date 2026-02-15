export const SOCIAL_PLATFORMS = [
  { name: "Facebook", domain: "facebook.com" },
  { name: "Instagram", domain: "instagram.com" },
  { name: "Twitter/X", domain: "twitter.com OR x.com" },
  { name: "LinkedIn", domain: "linkedin.com" },
  { name: "TikTok", domain: "tiktok.com" },
  { name: "Reddit", domain: "reddit.com" },
  { name: "YouTube", domain: "youtube.com" },
  { name: "GitHub", domain: "github.com" },
  { name: "Pinterest", domain: "pinterest.com" },
  { name: "Snapchat", domain: "snapchat.com" },
  { name: "Telegram", domain: "t.me OR telegram.org" },
  { name: "Discord", domain: "discord.com OR discord.gg" },
];

export const CATEGORIES = [
  {
    id: "phone",
    label: "Phone Number",
    icon: "📞",
    placeholder: "e.g. +40566313665 or 0566313665",
    description: "Search across directories, social media, documents & leak databases",
    hint: "Auto-generates variations: +country code, (area) format, dashes, dots, spaces, 00-prefix, etc.",
  },
  {
    id: "name",
    label: "Name / Username",
    icon: "👤",
    placeholder: "e.g. John Smith or j0hn_sm1th",
    description: "Cross-reference social media, public records, forums & professional sites",
    hint: "Generates: full name, last-first, initials, username patterns (firstname.lastname, f_lastname, etc.)",
  },
  {
    id: "email",
    label: "Email Address",
    icon: "✉",
    placeholder: "e.g. john.smith@gmail.com",
    description: "Find linked accounts, document mentions, paste sites & data exposures",
    hint: "Cross-references full email, username across other providers, searches for associated accounts.",
  },
  {
    id: "location",
    label: "Location / Address",
    icon: "📍",
    placeholder: "e.g. 123 Main St, New York or Amsterdam, NL",
    description: "Search maps, property records, social posts & news from a location",
    hint: "Searches maps, property records, social media geo-posts, news, and local business listings.",
  },
  {
    id: "username",
    label: "Username / Handle",
    icon: "🔗",
    placeholder: "e.g. @johndoe or johndoe123",
    description: "Scan 12+ social platforms, forums, gaming profiles & paste sites",
    hint: "Scans 12+ social platforms individually, plus forums, gaming profiles, and paste sites.",
  },
  {
    id: "domain",
    label: "Domain / Website",
    icon: "🌐",
    placeholder: "e.g. example.com",
    description: "Enumerate pages, subdomains, exposed files, admin panels & mentions",
    hint: "Enumerates pages, subdomains, exposed files, admin panels, directory listings, external mentions.",
  },
];

export const COMMON_EMAIL_DOMAINS = [
  "gmail.com", "yahoo.com", "hotmail.com", "outlook.com",
  "protonmail.com", "icloud.com", "mail.com",
];