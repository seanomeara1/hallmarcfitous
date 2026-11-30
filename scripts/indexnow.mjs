// Notify IndexNow (Bing, Yandex, Seznam, Naver; shared with ChatGPT search via Bing)
// that site URLs have changed. Run after a deploy:  node scripts/indexnow.mjs
// Key file is served from /public/d4d9dbc2079c4581b2d352987fae56e3.txt
const HOST = "www.hallmarcfitouts.com.au";
const KEY = "d4d9dbc2079c4581b2d352987fae56e3";

const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs -> HTTP ${res.status}`);
