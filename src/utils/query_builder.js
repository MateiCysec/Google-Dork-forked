import { buildPhoneQueries, buildEmailQueries } from "./builders/phone_email";
import {
  buildNameQueries,
  buildLocationQueries,
  buildUsernameQueries,
  buildDomainQueries,
} from "./builders/name_location_domain";

const BUILDERS = {
  phone: buildPhoneQueries,
  name: buildNameQueries,
  email: buildEmailQueries,
  location: buildLocationQueries,
  username: buildUsernameQueries,
  domain: buildDomainQueries,
};

export function buildSearchQueries(category, input) {
  return (BUILDERS[category] || (() => []))(input);
}