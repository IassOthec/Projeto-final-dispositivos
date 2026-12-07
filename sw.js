
const CACHE_NAME = "verdelar-v2";

const ARQUIVOS = [
    "./",
    "./index.html",
    "./cadastro.html",
    "./plantas.html",
    "./agenda.html",
    "./diario.html",
    "./style.css",
    "./app.js",
    "./manifest.webmanifest"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ARQUIVOS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys()
            .then(chaves => Promise.all(
                chaves
                    .filter(chave => chave !== CACHE_NAME)
                    .map(chave => caches.delete(chave))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        caches.match(event.request).then(cached => {
            if (cached) return cached;

            return fetch(event.request)
                .then(resposta => {
                    if (resposta && resposta.ok) {
                        const copia = resposta.clone();

                        caches.open(CACHE_NAME).then(cache => {
                            cache.put(event.request, copia);
                        });
                    }

                    return resposta;
                })
                .catch(() => {
                    if (event.request.mode === "navigate") {
                        return caches.match("./index.html");
                    }
                });
        })
    );
});
