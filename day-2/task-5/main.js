if ('serviceWorker' in navigator) {
  navigator.serviceWorker
  .register('sw.js')
  .then((register) => console.info("service worker registered"))
  .catch((error) => console.error('service worker error',error));
}


fetch('https://jsonplaceholder.typicode.com/posts')