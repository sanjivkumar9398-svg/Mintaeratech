import { NextResponse } from "next/server";

// Temporary maintenance mode: every page returns a "back soon" notice with HTTP 503,
// which tells Google the site is down only for a while, so rankings are kept.
// To bring the website back, delete this file.
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mintaera Technologies | Back soon</title><link rel="icon" href="/favicon.ico"><style>body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0B2420;color:#fff;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;text-align:center;padding:24px}h1{font-weight:300;font-size:clamp(28px,5vw,44px);margin:0 0 12px}p{color:rgba(255,255,255,.7);margin:6px 0;line-height:1.6}a{color:#3fd1b5;text-decoration:none}.k{letter-spacing:.2em;text-transform:uppercase;font-size:12px;color:#3fd1b5;margin-bottom:18px}</style></head><body><main><div class="k">Mintaera Technologies</div><h1>We'll be back shortly.</h1><p>Our website is getting an update and will be back online in a few days.</p><p>Need us now? Email <a href="mailto:business@mintaeratech.com">business@mintaeratech.com</a></p></main></body></html>`;

export function middleware() {
  return new NextResponse(html, {
    status: 503,
    headers: { "Content-Type": "text/html; charset=utf-8", "Retry-After": "259200", "Cache-Control": "no-store" },
  });
}

export const config = {
  matcher: ["/((?!_next/|favicon|apple-touch-icon|android-chrome).*)"],
};
