// Adds the files GitHub Pages needs after `next build` with STATIC_EXPORT=1.
import { writeFileSync } from 'node:fs';

const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const pick = `var l=(navigator.language||'').toLowerCase().indexOf('ar')===0?'ar':'en';try{var c=document.cookie.match(/NEXT_LOCALE=(ar|en)/);if(c)l=c[1]}catch(e){}`;
const page = (title, script) => `<!doctype html><html><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>${title}</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#111a2d;color:#fff;font-family:system-ui,sans-serif}a{color:#F9C301}</style>
<script>${script}</script></head><body><p><a href="${base}/en/">Solutions Scouts</a> · <a href="${base}/ar/">سوليوشنز سكاوتس</a></p></body></html>`;

writeFileSync('out/.nojekyll', '');
writeFileSync('out/index.html', page('Solutions Scouts', `${pick}location.replace('${base}/'+l+'/');`));
// unknown paths: send to the localized 404 of the matching language
writeFileSync('out/404.html', page('Page not found', `var p=location.pathname.replace('${base}','');var l=p.indexOf('/ar')===0?'ar':'en';location.replace('${base}/'+l+'/404/');`));
console.log('pages postbuild done, base =', base || '/');
