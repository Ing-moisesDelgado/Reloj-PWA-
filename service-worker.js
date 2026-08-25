// Nombre de la memoria Caché utilizada por la aplicación 
// SI EL DISPOSITIVO NO TIENE INTERNET, SE MOSTRARÁ EL CONTENIDO DE LA MEMORIA CACHÉ

const NOMBRE_CACHE = 'reloj-pwa-v1';

// Lista de archivos para que la aplicacion funcione sin conexión

const ARCHIVOS_CACHE = [

    "./",
    "./index.html",
    "./styles.css",
    "./app.js",
    "./manifest.json",
    "./nuestro_logo.png",
    "./icons/icon-192.png",
    "./icons/icon-512.png"

];

// Procederemos a instalar el service worker y a guardar en la memoria caché los archivos de la aplicación

self.addEventListener('install', (evento) => {

    // Esperar a que se complete la instalación del service worker
    evento.waitUntil(

        // Abrir la memoria caché y guardar los archivos de la aplicación
        caches.open(NOMBRE_CACHE).then(function(memoriaCache) {
            return memoriaCache.addAll(ARCHIVOS_CACHE);
        })
    );

});

// Se ejecuta cada que la aplicación solicita un archivo, para ver si está en la memoria caché o si se debe descargar de internet

self.addEventListener('fetch', (evento) => {

    //responde con el archivo de la memoria caché o lo descarga de internet
    evento.respondWith(
        caches.match(evento.request).then(function(respuestacache) {

            // Si el archivo está en la memoria caché, se devuelve
            return respuestacache || fetch(evento.request);
        })
        );
    });