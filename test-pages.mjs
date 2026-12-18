// Run with node test-pages.mjs. No web server or external packages.
process.argv.push('--check');
await import('./generate-pages.mjs');
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const localeJS = readFileSync('locale.js','utf8');
const demoJS = readFileSync('demo.js','utf8');
const origin = 'https://tirsiratakip.com';
const root = readFileSync('index.html','utf8');
const locales = [...root.matchAll(/<a [^>]*hreflang="(\w+)" href="([^"]+)"/g)];
assert.equal(locales.length,29);

function visit(path, language, saved, userAgent = '') {
  const links = locales.map(([,hreflang,href]) => ({hreflang,href:origin + href}));
  const campaign = {href:origin + '/campaign/?lang=uk'};
  let redirect;
  const menu = {querySelectorAll: () => links, addEventListener() {}};
  runInNewContext(localeJS, {
    URL, URLSearchParams,
    document: {querySelector: () => menu, querySelectorAll: () => [campaign], addEventListener() {}},
    navigator: {languages:[language], userAgent},
    location: {href:origin + path, replace(href) {redirect = href;}},
    localStorage: {getItem() {return saved;}},
  });
  return {links, redirect, campaign};
}

for (const [,code,path] of locales) {
  const page = readFileSync(path.slice(1) + 'index.html','utf8');
  assert(page.includes('rel="canonical" href="' + origin + path + '"'));
  assert.equal(page.includes('dir="rtl"'), ['ar','fa'].includes(code));
  assert(page.includes('src="/locale.js"') && page.includes('src="/demo.js"'));
  assert.equal(visit('/',code).redirect, code === 'tr' ? undefined : origin + path);
  if (code !== 'tr') assert.equal(visit(path,'tr','tr').redirect,undefined);
}
assert.equal(visit('/?lang=tr','en').redirect,undefined);
assert.equal(visit('/','zh-CN','uk').redirect,origin+'/uk/');
assert.equal(visit('/','de',null,'ExampleBot').redirect,undefined);
assert.equal(visit('/','xx').redirect,origin+'/en/');
const sample = visit('/?utm_source=forum&x=1#how','uk-UA');
assert.equal(sample.redirect,origin+'/uk/?utm_source=forum&x=1#how');
assert.equal(sample.campaign.href,origin+'/campaign/?lang=uk&utm_source=forum');
assert.equal(sample.links.find(link=>link.hreflang==='tr').href,origin+'/?utm_source=forum&x=1&lang=tr#how');

// Exercise both branches of the shared demo, with sounds disabled.
for (const reduced of [true,false]) {
  const states = new Set();
  const callbacks = {};
  const nodes = {scene:{classList:{add:c=>states.add(c),remove:(...names)=>names.forEach(c=>states.delete(c))}}, clock:{}};
  let fire, delay, focused;
  for (const name of ['try','stop']) {
    nodes[name] = {addEventListener(event,fn){callbacks[name]=fn;},focus(){focused=name;}};
  }
  runInNewContext(demoJS,{
    document:{getElementById:id=>nodes[id]}, window:{}, navigator:{},
    matchMedia:()=>({matches:reduced}), setInterval(){}, clearInterval(){}, clearTimeout(){},
    setTimeout(fn,ms){fire=fn;delay=ms;}
  });
  callbacks.try();
  assert(states.has('gone') && nodes.try.hidden);
  assert.equal(delay,reduced ? 0 : 1900);
  fire();
  assert(states.has('ring') && focused==='stop');
  callbacks.stop();
  assert(!states.size && !nodes.try.hidden && focused==='try');
}
console.log('Locale links, redirects, query strings, campaign handoff and both demo modes passed.');
