const CACHE = "playhub-ar-v20";
const PREFIX = 'playhub-ar-';
const LEGACY = ['playhub-unified-v13'];
function isOwnCache(k) { return (k.startsWith(PREFIX) || LEGACY.indexOf(k) !== -1) && k !== CACHE; }
const CORE = ["./", "index.html", "manifest.json", "icon.svg", "install.js", "offline.html", "config.js", "games.js", "games2.js", "games3.js", "app.js"];
const ICONS = ["assets/icons/Love-game.svg", "assets/icons/Mo.webp", "assets/icons/Survey.svg", "assets/icons/aadati-pro.webp", "assets/icons/ai-image-bot.svg", "assets/icons/alamna-virtual-world.svg", "assets/icons/aqsatha-ar.svg", "assets/icons/arabic-explainer-studio.webp", "assets/icons/arabic-snake-game.svg", "assets/icons/arabic-text-fixer.webp", "assets/icons/arena-online-v2.svg", "assets/icons/arena-online.svg", "assets/icons/balcony-war-ar.webp", "assets/icons/bill-split-ar.svg", "assets/icons/cairo-tower-ar.svg", "assets/icons/castle-guard-3d.svg", "assets/icons/cinema-studio-3d.svg", "assets/icons/countdown-ar.svg", "assets/icons/crazy-cairo-3d.webp", "assets/icons/dagt-ar.svg", "assets/icons/daily-muslim-app.webp", "assets/icons/dawwarha-wheel.svg", "assets/icons/desert-deck-ar.svg", "assets/icons/desert-snake-ar.svg", "assets/icons/echo-loop-ar.svg", "assets/icons/echoes-game.svg", "assets/icons/econ-world-sim.svg", "assets/icons/egypt-games.svg", "assets/icons/ektebha-sah.webp", "assets/icons/face-studio-ar.svg", "assets/icons/fatoorty-ar.svg", "assets/icons/feteer-factory-ar.svg", "assets/icons/focus-timer-app.svg", "assets/icons/foul-man-ar.webp", "assets/icons/galaxy-runner-3d.svg", "assets/icons/gam3eya.svg", "assets/icons/game-engine-3d-ar.svg", "assets/icons/game-maker-ar.svg", "assets/icons/ghost-yourself-game.svg", "assets/icons/habits-tracker-app.svg", "assets/icons/hafez-cards.webp", "assets/icons/harb-el-cards.webp", "assets/icons/highway-chase-3d.svg", "assets/icons/hikayat-series.svg", "assets/icons/ikhtar-moghamartak-ar.webp", "assets/icons/iqaa-game.webp", "assets/icons/js-flashcards-ar.svg", "assets/icons/js-playground-ar.svg", "assets/icons/kalemat-alyoum-ar.webp", "assets/icons/kartak-cards.svg", "assets/icons/karti-card.svg", "assets/icons/king-of-the-river-3d.webp", "assets/icons/knight-arena-3d.svg", "assets/icons/laser-mirrors-ar.svg", "assets/icons/living-city-3d.svg", "assets/icons/marsama-ar.webp", "assets/icons/masareefy.webp", "assets/icons/masr-el-naharda.webp", "assets/icons/masrofy-app.svg", "assets/icons/meme-studio-ar.svg", "assets/icons/mind-arena-ar.svg", "assets/icons/mohafzat-quiz-ar.svg", "assets/icons/neon-storm-3d.svg", "assets/icons/night-word-ar.svg", "assets/icons/nile-civilization-ar.svg", "assets/icons/notes-app-ar.svg", "assets/icons/omrak-ar.svg", "assets/icons/orbit-hopper-ar.svg", "assets/icons/pdfy-ar.svg", "assets/icons/pharaoh-curse-3d.svg", "assets/icons/pharaoh-memory-ar.svg", "assets/icons/pharaoh-world-3d.svg", "assets/icons/phone-organizer.webp", "assets/icons/pirate-battle-3d.svg", "assets/icons/planet-merge-ar.svg", "assets/icons/qassemha-ar.svg", "assets/icons/rat-hunt-ar.svg", "assets/icons/rule-flip-ar.svg", "assets/icons/sand-sword-rpg.svg", "assets/icons/seefy-cv.svg", "assets/icons/shadow-dungeon-ar.svg", "assets/icons/shahada.svg", "assets/icons/shop-toolkit-ar.svg", "assets/icons/skeleton-battle-3d.svg", "assets/icons/sotouh-game.svg", "assets/icons/space-guard-3d.svg", "assets/icons/speech-to-text.svg", "assets/icons/speed-reader-ar.svg", "assets/icons/taarafni.svg", "assets/icons/tahaddi-almalumat.webp", "assets/icons/tahnea-cards.svg", "assets/icons/tank-war-3d.svg", "assets/icons/tasbeeh-app-ar.webp", "assets/icons/time-loop-ar.svg", "assets/icons/typing-race-ar.webp", "assets/icons/typing-test-ar.svg", "assets/icons/video-studio-ar.svg", "assets/icons/watsdirect-ar.svg", "assets/icons/weather-app-ar.svg", "assets/icons/whatsapp-chat-viewer.svg", "assets/icons/zakhrafha-ar.svg", "assets/icons/zombie-siege-3d.svg"];
self.addEventListener("install", e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(async c => {
      await c.addAll(CORE);
      await Promise.all(ICONS.map(u => c.add(u).catch(() => {})));
    })
  );
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(isOwnCache).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request).then(hit => hit || (e.request.mode === "navigate" ? caches.match("offline.html") : undefined)))
  );
});
