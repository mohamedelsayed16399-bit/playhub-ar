const CACHE = "playhub-ar-v19";
const PREFIX = 'playhub-ar-';
const LEGACY = ['playhub-unified-v13'];
function isOwnCache(k) { return (k.startsWith(PREFIX) || LEGACY.indexOf(k) !== -1) && k !== CACHE; }
const CORE = ["./", "index.html", "manifest.json", "icon.svg", "install.js", "offline.html", "config.js", "games.js", "games2.js", "games3.js", "app.js"];
const ICONS = [
  "https://mohamedelsayed16399-bit.github.io/daily-muslim-app/icons/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/arabic-explainer-studio/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/arena-online-v2/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/shop-toolkit-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/aadati-pro/icons/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/arabic-snake-game/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/masareefy/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/harb-el-cards/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/hafez-cards/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/ikhtar-moghamartak-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/iqaa-game/icons/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/marsama-ar/icons/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/kalemat-alyoum-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/tahaddi-almalumat/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/typing-race-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/js-playground-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/living-city-3d/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/castle-guard-3d/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/tasbeeh-app-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/skeleton-battle-3d/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/galaxy-runner-3d/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/econ-world-sim/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/alamna-virtual-world/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/Chat-tool/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/arena-online/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/video-studio-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/game-maker-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/game-engine-3d-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/taarafni/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/ai-image-bot/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/ghost-yourself-game/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/speech-to-text/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/shahada/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/masrofy-app/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/pharaoh-world-3d/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/bill-split-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/Survey/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/whatsapp-chat-viewer/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/cinema-studio-3d/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/nile-civilization-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/rule-flip-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/quality-report-tool/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/face-studio-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/sand-sword-rpg/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/Love-game/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/echo-loop-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/typing-test-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/pharaoh-curse-3d/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/mind-arena-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/neon-storm-3d/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/meme-studio-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/gam3eya/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/desert-deck-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/time-loop-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/space-guard-3d/icons/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/zombie-siege-3d/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/countdown-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/tank-war-3d/icons/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/speed-reader-ar/icons/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/seefy-cv/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/orbit-hopper-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/weather-app-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/habits-tracker-app/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/focus-timer-app/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/kartak-cards/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/knight-arena-3d/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/karti-card/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/pirate-battle-3d/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/highway-chase-3d/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/shadow-dungeon-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/watsdirect-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/laser-mirrors-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/dawwarha-wheel/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/js-flashcards-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/fatoorty-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/notes-app-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/planet-merge-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/aqsatha-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/tahnea-cards/icons/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/pdfy-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/zakhrafha-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/qassemha-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/dagt-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/feteer-factory-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/cairo-tower-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/desert-snake-ar/icon.svg",
  "https://mohamedelsayed16399-bit.github.io/mohafzat-quiz-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/night-word-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/omrak-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/rat-hunt-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/pharaoh-memory-ar/icon-512.png",
  "https://mohamedelsayed16399-bit.github.io/Mo/icons/icon-512.png"
];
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
