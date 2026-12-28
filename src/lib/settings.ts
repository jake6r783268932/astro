import { sanityClient } from "sanity:client";

export async function getSettings() {
  const settings = await sanityClient.fetch(`*[_id == "siteSettings"][0]`);
  return settings ?? {};
}