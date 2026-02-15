import { COMMON_EMAIL_DOMAINS } from "../data/constants";

export function generatePhoneVariations(phone) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7) return [`"${phone}"`];

  const v = new Set();
  v.add(`"${digits}"`);
  v.add(`"+${digits}"`);

  if (digits.length >= 10) {
    const cc = digits.slice(0, digits.length - 10);
    const area = digits.slice(digits.length - 10, digits.length - 7);
    const mid = digits.slice(digits.length - 7, digits.length - 4);
    const last = digits.slice(digits.length - 4);

    if (cc) {
      v.add(`"+${cc} ${area} ${mid} ${last}"`);
      v.add(`"+${cc}-${area}-${mid}-${last}"`);
      v.add(`"+${cc}(${area})${mid}-${last}"`);
      v.add(`"+${cc} (${area}) ${mid}-${last}"`);
      v.add(`"+${cc} (${area}) ${mid} ${last}"`);
      v.add(`"00${cc}${area}${mid}${last}"`);
      v.add(`"00${cc} ${area} ${mid} ${last}"`);
    }

    v.add(`"(${area}) ${mid}-${last}"`);
    v.add(`"(${area})${mid}-${last}"`);
    v.add(`"${area}-${mid}-${last}"`);
    v.add(`"${area}.${mid}.${last}"`);
    v.add(`"${area} ${mid} ${last}"`);
  }

  if (digits.length >= 11 && digits.length <= 12) {
    v.add(`"+${digits}"`);
  }

  return Array.from(v);
}

export function generateNameVariations(name) {
  const parts = name.trim().split(/\s+/);
  const v = new Set();
  v.add(`"${name}"`);

  if (parts.length >= 2) {
    const f = parts[0], l = parts[parts.length - 1];
    v.add(`"${f} ${l}"`);
    v.add(`"${l}, ${f}"`);
    v.add(`"${f[0]}. ${l}"`);
    v.add(`"${f.toLowerCase()}${l.toLowerCase()}"`);
    v.add(`"${f.toLowerCase()}_${l.toLowerCase()}"`);
    v.add(`"${f.toLowerCase()}.${l.toLowerCase()}"`);
    v.add(`"${f[0].toLowerCase()}${l.toLowerCase()}"`);
  }
  return Array.from(v);
}

export function generateEmailVariations(email) {
  const v = new Set();
  v.add(`"${email}"`);

  const at = email.indexOf("@");
  if (at > 0) {
    const local = email.slice(0, at);
    const domain = email.slice(at + 1);
    v.add(`"${local}"`);
    v.add(`"${local}" "${domain}"`);
    for (const d of COMMON_EMAIL_DOMAINS) {
      if (d !== domain) v.add(`"${local}@${d}"`);
    }
  }
  return Array.from(v);
}

export function generateLocationVariations(location) {
  const v = new Set();
  v.add(`"${location}"`);
  const parts = location.split(",").map((p) => p.trim());
  if (parts.length > 1) {
    for (const part of parts) v.add(`"${part}"`);
  }
  return Array.from(v);
}