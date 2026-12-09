import type { APIRoute } from "astro";

// The single-page v4 landing page moved to the keyword pages of the new site.
export const GET: APIRoute = ({ redirect, url }) => redirect(`/phuket-property-investment${url.search}`, 301);
