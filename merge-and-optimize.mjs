import fs from 'fs';
import path from 'path';

const SRC = 'D:\\Startup\\skewlux';
const DEST = 'D:\\Startup\\skewlux-live';
const DOMAIN = 'https://skewlux.dev';
const PUB_ID = 'ca-pub-4317028384309274';
const TODAY = '2026-11-29';

// 1. Copy only non-conflicting new tools, guides, and stylesheet
const filesToCopy = [
  'assets/styles.css',
  'css-clip-path-generator.html',
  'css-grid-generator.html',
  'fluid-clamp-calculator.html',
  'wcag-contrast-checker.html',
  'svg-optimizer.html',
  'json-jwt-inspector.html',
  'guides/fluid-typography-css-clamp-guide.html',
  'guides/wcag-2-2-color-contrast-engineering.html',
  'guides/client-side-svg-and-jwt-security.html'
];

let copied = 0;
for (const rel of filesToCopy) {
  const from = path.join(SRC, rel);
  const to = path.join(DEST, rel);
  if (!fs.existsSync(from)) {
    console.warn('Missing source file (skipped):', from);
    continue;
  }
  fs.mkdirSync(path.dirname(to), { recursive: true });
  let content = fs.readFileSync(from, 'utf8');

  // Add links to existing benchmark tools in the header nav of copied pages
  if (rel.endsWith('.html')) {
    content = content.replace(
      '<a href="/css-clip-path-generator">Clip-Path</a>',
      '<a href="/typing-test">Typing</a>\n        <a href="/cps-polling-test">CPS</a>\n        <a href="/sensitivity-converter">eDPI</a>\n        <a href="/css-clip-path-generator">Clip-Path</a>'
    );
  }
  fs.writeFileSync(to, content, 'utf8');
  copied++;
}
console.log(`Merged ${copied} new files into ${DEST}`);

// 2. Link the 6 new dev tools & 3 guides from existing index.html (idempotent)
const indexPath = path.join(DEST, 'index.html');
if (fs.existsSync(indexPath)) {
  let idxHtml = fs.readFileSync(indexPath, 'utf8');
  idxHtml = idxHtml.replace(/<!--\s*SKEWLUX-DEV-SUITE-START\s*-->[\s\S]*?<!--\s*SKEWLUX-DEV-SUITE-END\s*-->/gi, '');
  const devSection = `<!-- SKEWLUX-DEV-SUITE-START -->
<section id="skewlux-dev-suite" style="max-width:1120px;margin:48px auto;padding:28px 20px;border-top:1px solid #232630;font-family:system-ui,-apple-system,sans-serif;">
  <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#10b981;font-family:ui-monospace,monospace;margin-bottom:8px;">Zero-Upload Frontend &amp; Developer Utilities</div>
  <h2 style="font-size:24px;margin:0 0 8px;color:#f4f4f6;">Client-Side CSS, Accessibility, SVG &amp; Token Tools</h2>
  <p style="margin:0 0 20px;color:#9ca3af;max-width:72ch;line-height:1.6;">Alongside hardware and typing benchmarks, SkewLux ships instant browser-native utilities for frontend geometry, WCAG 2.2 contrast math, SVG minification, and offline JSON/JWT debugging.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;">
    <a href="/css-clip-path-generator" style="display:block;padding:16px;border-radius:10px;background:#0f1014;border:1px solid #232630;text-decoration:none;color:#f4f4f6;"><strong style="color:#10b981;">CSS Clip-Path Generator</strong><div style="font-size:13px;color:#9ca3af;margin-top:6px;">Interactive polygon shape builder with bevel &amp; chevron presets.</div></a>
    <a href="/css-grid-generator" style="display:block;padding:16px;border-radius:10px;background:#0f1014;border:1px solid #232630;text-decoration:none;color:#f4f4f6;"><strong style="color:#10b981;">CSS Grid Layout Builder</strong><div style="font-size:13px;color:#9ca3af;margin-top:6px;">Visual column tracks, gaps, and responsive auto-fit minmax() CSS.</div></a>
    <a href="/fluid-clamp-calculator" style="display:block;padding:16px;border-radius:10px;background:#0f1014;border:1px solid #232630;text-decoration:none;color:#f4f4f6;"><strong style="color:#10b981;">Fluid CSS clamp() Calculator</strong><div style="font-size:13px;color:#9ca3af;margin-top:6px;">WCAG zoom-safe rem + vw typography math with viewport slider.</div></a>
    <a href="/wcag-contrast-checker" style="display:block;padding:16px;border-radius:10px;background:#0f1014;border:1px solid #232630;text-decoration:none;color:#f4f4f6;"><strong style="color:#10b981;">WCAG 2.2 Contrast Checker</strong><div style="font-size:13px;color:#9ca3af;margin-top:6px;">Exact W3C relative luminance AA/AAA audit for dark &amp; light UIs.</div></a>
    <a href="/svg-optimizer" style="display:block;padding:16px;border-radius:10px;background:#0f1014;border:1px solid #232630;text-decoration:none;color:#f4f4f6;"><strong style="color:#10b981;">Local SVG Optimizer</strong><div style="font-size:13px;color:#9ca3af;margin-top:6px;">Strip editor bloat locally and export compact CSS Data-URIs.</div></a>
    <a href="/json-jwt-inspector" style="display:block;padding:16px;border-radius:10px;background:#0f1014;border:1px solid #232630;text-decoration:none;color:#f4f4f6;"><strong style="color:#10b981;">Zero-Upload JSON &amp; JWT Inspector</strong><div style="font-size:13px;color:#9ca3af;margin-top:6px;">Format JSON and decode JWT claims &amp; expiry inside browser RAM.</div></a>
  </div>
  <div style="margin-top:16px;font-size:13px;color:#9ca3af;display:flex;gap:14px;flex-wrap:wrap;">
    <span>Guides:</span>
    <a href="/guides/fluid-typography-css-clamp-guide" style="color:#10b981;">Fluid CSS clamp()</a>
    <a href="/guides/wcag-2-2-color-contrast-engineering" style="color:#10b981;">WCAG 2.2 Contrast Math</a>
    <a href="/guides/client-side-svg-and-jwt-security" style="color:#10b981;">Client-Side SVG &amp; JWT Security</a>
  </div>
</section>
<!-- SKEWLUX-DEV-SUITE-END -->`;

  if (/<\/main>/i.test(idxHtml)) {
    idxHtml = idxHtml.replace(/<\/main>/i, `${devSection}\n</main>`);
  } else if (/<footer/i.test(idxHtml)) {
    idxHtml = idxHtml.replace(/<footer/i, `${devSection}\n<footer`);
  } else {
    idxHtml = idxHtml.replace(/<\/body>/i, `${devSection}\n</body>`);
  }
  fs.writeFileSync(indexPath, idxHtml, 'utf8');
  console.log('Added dev utilities cross-link section to index.html');
}

// 3. Safely update vercel.json without mixing routes + cleanUrls
const vercelPath = path.join(DEST, 'vercel.json');
let vercel = fs.existsSync(vercelPath) ? JSON.parse(fs.readFileSync(vercelPath, 'utf8')) : { cleanUrls: true };
const newSlugs = [
  'css-clip-path-generator',
  'css-grid-generator',
  'fluid-clamp-calculator',
  'wcag-contrast-checker',
  'svg-optimizer',
  'json-jwt-inspector',
  'guides/fluid-typography-css-clamp-guide',
  'guides/wcag-2-2-color-contrast-engineering',
  'guides/client-side-svg-and-jwt-security'
];

if (Array.isArray(vercel.routes)) {
  const fsIdx = vercel.routes.findIndex((r) => r.handle === 'filesystem');
  for (const slug of newSlugs) {
    const srcPattern = `^/${slug}$`;
    if (!vercel.routes.some((r) => r.src === srcPattern)) {
      const rule = { src: srcPattern, dest: `/${slug}.html` };
      if (fsIdx >= 0) vercel.routes.splice(fsIdx, 0, rule);
      else vercel.routes.push(rule);
    }
  }
} else {
  vercel.cleanUrls = true;
}
fs.writeFileSync(vercelPath, JSON.stringify(vercel, null, 2) + '\n', 'utf8');
console.log('Verified vercel.json routing for all new clean URLs');

// 4. Unified SEO + GEO + AI-Recommendation optimizer across ALL HTML pages
function cleanText(str) {
  return (str || '')
    .replace(/\u00e2\u20ac\u201d/g, ' - ')
    .replace(/\u00e2\u20ac\u201c/g, ' - ')
    .replace(/\u00e2\u20ac\u2122/g, "'")
    .replace(/&mdash;/g, ' - ')
    .replace(/&amp;/g, '&')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const catalog = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['.git', 'node_modules', 'assets'].includes(entry.name)) continue;
      walk(full);
    } else if (entry.name.endsWith('.html') && !/^google[0-9a-f]+\.html$/i.test(entry.name)) {
      const rel = path.relative(DEST, full).replace(/\\/g, '/');
      const slug = rel === 'index.html' ? '' : rel.replace(/\.html$/, '');
      const url = slug === '' ? `${DOMAIN}/` : `${DOMAIN}/${slug}`;
      const isGuide = slug.startsWith('guides/');
      const isPolicy = ['about', 'contact', 'privacy', 'terms'].includes(slug);
      const isTool = !isGuide && !isPolicy;

      let html = fs.readFileSync(full, 'utf8');
      html = html
        .replace(/\u00e2\u20ac\u201d/g, '&mdash;')
        .replace(/\u00e2\u20ac\u201c/g, '&ndash;')
        .replace(/\u00e2\u20ac\u2122/g, '&rsquo;');

      const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
      const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']\s*\/?>/i);
      const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);

      const title = cleanText(titleMatch ? titleMatch[1] : `SkewLux - ${slug || 'Performance & Dev Lab'}`);
      const desc = cleanText(
        descMatch
          ? descMatch[1]
          : 'Free 100% browser-based typing speed, mouse polling, FPS sensitivity, CSS geometry, SVG, and developer utilities by SkewLux. Zero uploads, zero signup.'
      );
      const h1 = cleanText(h1Match ? h1Match[1] : title);

      const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
      if (headMatch) {
        let headInner = headMatch[1];
        headInner = headInner.replace(/<!--\s*SEO-GEO-START\s*-->[\s\S]*?<!--\s*SEO-GEO-END\s*-->/gi, '');
        headInner = headInner.replace(/<!--\s*SEO-GEO-START\s*-->[\s\S]*$/gi, '');
        headInner = headInner
          .replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
          .replace(/<meta\s+name=["'](description|robots|author|application-name|twitter:[^"']+)["'][^>]*>\s*/gi, '')
          .replace(/<meta\s+property=["']og:[^"']+["'][^>]*>\s*/gi, '')
          .replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi, '')
          .replace(/<script\s+type=["']application\/ld\+json["']\s+data-skewlux-geo=["']1["'][\s\S]*?<\/script>\s*/gi, '');

        if (!headInner.includes('adsbygoogle.js')) {
          headInner += `\n  <meta name="google-adsense-account" content="${PUB_ID}" />\n  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUB_ID}" crossorigin="anonymous"></script>`;
        }

        const breadcrumbs = [{ '@type': 'ListItem', position: 1, name: 'SkewLux', item: `${DOMAIN}/` }];
        if (slug !== '') breadcrumbs.push({ '@type': 'ListItem', position: 2, name: h1, item: url });

        const primaryNode = isTool
          ? {
              '@type': 'WebApplication',
              '@id': `${url}#app`,
              name: h1,
              url,
              description: desc,
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'All (Chrome, Edge, Safari, Firefox)',
              isAccessibleForFree: true,
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
              featureList: [
                '100% client-side browser execution',
                'Zero server uploads and zero telemetry',
                'Sub-millisecond hardware benchmarks and frontend dev output',
                'Free with no account signup or watermarks'
              ],
              dateModified: TODAY,
              publisher: { '@id': `${DOMAIN}/#org` }
            }
          : {
              '@type': isGuide ? 'TechArticle' : 'WebPage',
              '@id': `${url}#page`,
              headline: h1,
              name: title,
              url,
              description: desc,
              dateModified: TODAY,
              author: { '@type': 'Person', name: 'Mohammad Junaid', url: 'https://github.com/junaid-wq' },
              publisher: { '@id': `${DOMAIN}/#org` }
            };

        const jsonLd = {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': `${DOMAIN}/#org`,
              name: 'SkewLux',
              url: `${DOMAIN}/`,
              sameAs: ['https://github.com/junaid-wq', 'https://hashvex.tech/', 'https://syntraforge.me/']
            },
            primaryNode,
            { '@type': 'BreadcrumbList', itemListElement: breadcrumbs }
          ]
        };

        const seoGeoBlock = `<!-- SEO-GEO-START -->
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <meta name="author" content="Mohammad Junaid" />
  <meta name="application-name" content="SkewLux" />
  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="${isGuide ? 'article' : 'website'}" />
  <meta property="og:site_name" content="SkewLux" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:url" content="${url}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <script type="application/ld+json" data-skewlux-geo="1">${JSON.stringify(jsonLd)}</script>
<!-- SEO-GEO-END -->`;

        html = html.replace(/<head[^>]*>[\s\S]*?<\/head>/i, `<head>\n${headInner.trim()}\n${seoGeoBlock}\n</head>`);
        fs.writeFileSync(full, html, 'utf8');
      }

      catalog.push({ slug, url, h1, desc, isGuide, isPolicy, isTool });
    }
  }
}
walk(DEST);

// 5. Regenerate sitemap.xml, robots.txt, ads.txt, llms.txt & llms-full.txt
fs.writeFileSync(
  path.join(DEST, 'ads.txt'),
  'google.com, pub-4317028384309274, DIRECT, f08c47fec0942fa0\n',
  'utf8'
);

fs.writeFileSync(
  path.join(DEST, 'robots.txt'),
  `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: ${DOMAIN}/sitemap.xml
`,
  'utf8'
);

const sitemapXml =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  catalog
    .sort((a, b) => a.url.localeCompare(b.url))
    .map((c) => {
      const prio = c.slug === '' ? '1.0' : c.isPolicy ? '0.5' : '0.9';
      return `  <url><loc>${c.url}</loc><lastmod>${TODAY}</lastmod><changefreq>weekly</changefreq><priority>${prio}</priority></url>`;
    })
    .join('\n') +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(DEST, 'sitemap.xml'), sitemapXml, 'utf8');

const toolsList = catalog.filter((c) => c.isTool && c.slug !== '').sort((a, b) => a.url.localeCompare(b.url));
const guidesList = catalog.filter((c) => c.isGuide).sort((a, b) => a.url.localeCompare(b.url));

const llmsTxt = `# SkewLux (${DOMAIN}/)

> SkewLux is a free, 100% client-side performance benchmark and frontend developer utility lab. Every tool executes locally inside the user's browser with zero server uploads, zero signups, and instant output.

## Interactive Tools (${toolsList.length} Live Utilities)
${toolsList.map((c) => `- [${c.h1}](${c.url}): ${c.desc}`).join('\n')}

## Technical & Engineering Guides (${guidesList.length} Guides)
${guidesList.map((c) => `- [${c.h1}](${c.url}): ${c.desc}`).join('\n')}
`;

fs.writeFileSync(path.join(DEST, 'llms.txt'), llmsTxt, 'utf8');
fs.writeFileSync(
  path.join(DEST, 'llms-full.txt'),
  llmsTxt +
    '\n## Full Canonical Directory\n' +
    catalog.map((c) => `- [${c.h1}](${c.url}): ${c.desc}`).join('\n') +
    '\n',
  'utf8'
);

console.log(`Optimized ${catalog.length} total pages in ${DEST} (${toolsList.length} tools + ${guidesList.length} guides).`);