/* Nova Thalen release alerts. No caching or offline logic. */
"use strict";

var DEFAULT_TITLE = "Nova Thalen — New Release";
var DEFAULT_BODY = "A new high-heat alien romance release is live.";
var DEFAULT_URL = "https://novathalen.com/";
var ICON = "/brand/nova-thalen-avatar.jpg";
var VAPID_PUBLIC_KEY = "BNoHMeOyuGjb_Nl1BUiOfjEld6JDs3I_eblkn9sZJbI7Guzzz6TRJ3KepZ6x3JeB9In6_3QVMhoifFFJo2morNI";

function urlBase64ToUint8Array(base64String) {
  var padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  var base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  var raw = atob(base64);
  var output = new Uint8Array(raw.length);
  for (var i = 0; i < raw.length; i += 1) output[i] = raw.charCodeAt(i);
  return output;
}

function sameOriginUrl(candidate) {
  try {
    var url = new URL(candidate || DEFAULT_URL, self.location.origin);
    if (url.origin !== self.location.origin) return DEFAULT_URL;
    return url.href;
  } catch (error) {
    return DEFAULT_URL;
  }
}

function readPayload(event) {
  var data = {};
  if (!event.data) return data;
  try {
    data = event.data.json();
  } catch (error) {
    try {
      data = { body: event.data.text() };
    } catch (inner) {
      data = {};
    }
  }
  return data && typeof data === "object" ? data : {};
}

self.addEventListener("install", function (event) {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", function (event) {
  var payload = readPayload(event);
  var title = typeof payload.title === "string" && payload.title.trim() ? payload.title.trim() : DEFAULT_TITLE;
  var body = typeof payload.body === "string" && payload.body.trim() ? payload.body.trim() : DEFAULT_BODY;
  var target = sameOriginUrl(payload.url || (payload.data && payload.data.url) || DEFAULT_URL);
  event.waitUntil(
    self.registration.showNotification(title, {
      body: body,
      icon: ICON,
      badge: ICON,
      data: { url: target }
    })
  );
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  var target = sameOriginUrl(event.notification.data && event.notification.data.url);
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (clients) {
      for (var i = 0; i < clients.length; i += 1) {
        var client = clients[i];
        if (client.url === target && "focus" in client) return client.focus();
      }
      for (var j = 0; j < clients.length; j += 1) {
        var open = clients[j];
        try {
          if (new URL(open.url).origin === self.location.origin && "focus" in open) {
            if ("navigate" in open) return open.navigate(target).then(function (navigated) {
              return navigated && navigated.focus ? navigated.focus() : open.focus();
            });
            return open.focus();
          }
        } catch (error) {
          /* Ignore a client whose URL cannot be parsed. */
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(target);
      return undefined;
    })
  );
});

self.addEventListener("pushsubscriptionchange", function (event) {
  event.waitUntil(
    self.registration.pushManager
      .subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
      })
      .then(function (subscription) {
        var json = subscription.toJSON();
        return fetch("/api/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            endpoint: json.endpoint,
            keys: json.keys
          })
        });
      })
  );
});
