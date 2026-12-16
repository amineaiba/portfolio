import { NextResponse, type NextRequest } from "next/server";

// Language routing. Pages live in app/[lang]/, but English has no prefix:
//   /fr/...  and /ar/...  -> served as they are
//   /en/...               -> redirected to the URL without /en (one URL per page)
//   anything else         -> served from /en/... without changing the URL
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (/^\/(fr|ar)(\/|$)/.test(pathname)) return NextResponse.next();

  if (/^\/en(\/|$)/.test(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/en" : `/en${pathname}`;
  return NextResponse.rewrite(url);
}

// Skip Next.js files, files with an extension (images, sitemap.xml,
// robots.txt, icon.svg) and the share images (opengraph-image).
export const config = {
  matcher: ["/((?!_next|.*\\..*|.*opengraph-image).*)"],
};
