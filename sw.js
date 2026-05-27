self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', event => {
  let data = { title: 'Staff Network Union', message: 'Hai un promemoria.' };
  try { data = event.data.json(); } catch(e) {}
  event.waitUntil(self.registration.showNotification(data.title || 'Staff Network Union', {
    body: data.message || '',
    icon: '/icon.svg',
    badge: '/icon.svg',
    tag: 'snu-' + Date.now(),
    requireInteraction: true,
    vibrate: [300, 100, 300, 100, 300],
    data: { url: data.url || '/' }
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.matchAll({type:'window'}).then(list => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return clients.openWindow(event.notification.data.url || '/');
  }));
});
