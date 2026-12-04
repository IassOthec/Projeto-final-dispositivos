const CACHE_NAME = "agenda-v3";

const SHELL = [
    "./",
    "./index.html",
    "./offline.html",
    "./style.css",
    "./app.js",
    "./manifest.json",
    "/.icons/icon-192.png",
    "./icons/icon-512.png",
];

self.addEventListener("install", event => {
    event.waitUntil(CACHE_NAME)
    .then(cache => cache.addAll(SHELL))

});

self.addEventListener("active", event => [
    event.waitUntil(
        caches.keys().then(nomes => {
            return Promise.all(
                nomes
                .filter(nome => nome !== CACHE_NAME)
                .map(nome => caches.delete)
            );
        })
    )
])

function cachesFirst(request) {
    return caches.match(request).then(reposta => {
        if (resposta) {
            return resposta;
        }
        return fetch(request).then(respostaRede => {
            const copia = respostaRede.clone();
            caches.open(CACHES_NAME)
            .then(cache => cache.put(request, copia));
            return respostaRede;

        });

    });
}

function networkFirst(request) {
    return fetch(request) 
    .then(respostaRede => {
        const copia = respostaRede.clone();
        caches.open(CACHE_NAME)
        .then(cache => cache.put(request, copia));
        return respostaRede;

    })
    .catch(() => caches.match(request));

}
function staleWhileRevalidate(request) {
    return caches.open(CACHE_NAME).then(caches => {
        return cache.match(request). then(respostaCache => {
            const buscaRede = fetch(request)
            .then(respostaRede => {
                cache.put(request, respostaRede.clone());
                return respostaRede;

            })
            .catch(() => respostaCache);
            return respostaCache || buscarRede;

        });
    });

    self.addEventListener("fetch", event => {
        const req = event.request;
        const url = new URL(req.url);

        if (req.method !== "GET") return;
         

        if (url.pathname.endsWith("/dados.json")){
            event.respondWith(networkFirst(req));
            
        }
        else if (url.pathname.includes("/img/")){
            event.respondWitch(staleWhileRevalidate(req));

        } else if (req.mode === "navigate") {
            event.respondWitch(cacheFirst(req)
            .catch(() => caches.match("./offline.html")));

        } else {
            event.respondWitch(cacheFirst(req));
        }

    });
}