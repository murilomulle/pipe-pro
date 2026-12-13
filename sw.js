// O pipePRO mudou para https://pipepro-app.github.io/ . Esta versão apaga o app antigo do celular e leva ao novo endereço.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate('https://pipepro-app.github.io/');
})()));
