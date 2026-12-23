/* Optional browser release alerts. Hidden unless the live host or ?pushdebug=1.
   On the live host the opt-in stays hidden unless /api/push-health reports ok and kv. */
(function () {
  "use strict";

  var VAPID_PUBLIC_KEY = "BNoHMeOyuGjb_Nl1BUiOfjEld6JDs3I_eblkn9sZJbI7Guzzz6TRJ3KepZ6x3JeB9In6_3QVMhoifFFJo2morNI";
  var widgets = [];
  var state = {
    mode: "hidden",
    busy: false,
    message: ""
  };

  function debugEnabled() {
    try {
      return new URLSearchParams(location.search).get("pushdebug") === "1";
    } catch (error) {
      return false;
    }
  }

  function liveHost() {
    var host = location.hostname;
    return host === "novathalen.com" || host === "www.novathalen.com";
  }

  function featureEnabled() {
    return liveHost() || debugEnabled();
  }

  var HEALTH_KEY = "nova-thalen-push-health";

  function readHealthCache() {
    try {
      var cached = sessionStorage.getItem(HEALTH_KEY);
      if (cached === "1") return true;
      if (cached === "0") return false;
    } catch (error) {
      return null;
    }
    return null;
  }

  function writeHealthCache(ok) {
    try {
      sessionStorage.setItem(HEALTH_KEY, ok ? "1" : "0");
    } catch (error) {
      /* Ignore a blocked sessionStorage. */
    }
  }

  function backendReady() {
    if (debugEnabled()) return Promise.resolve(true);
    var cached = readHealthCache();
    if (cached !== null) return Promise.resolve(cached);

    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timer = setTimeout(function () {
      if (controller) controller.abort();
    }, 3000);

    return fetch("/api/push-health", {
      method: "GET",
      cache: "no-store",
      credentials: "same-origin",
      signal: controller ? controller.signal : undefined
    }).then(function (response) {
      var type = (response.headers.get("content-type") || "").toLowerCase();
      if (!response.ok || type.indexOf("application/json") === -1) return false;
      return response.json().then(function (data) {
        return !!(data && data.ok === true && data.kv === true);
      }).catch(function () {
        return false;
      });
    }).catch(function () {
      return false;
    }).then(function (ok) {
      clearTimeout(timer);
      writeHealthCache(ok);
      return ok;
    });
  }

  function isIos() {
    var ua = navigator.userAgent || "";
    if (/iPad|iPhone|iPod/.test(ua)) return true;
    return navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  }

  function isStandalone() {
    if (navigator.standalone === true) return true;
    try {
      return window.matchMedia("(display-mode: standalone)").matches;
    } catch (error) {
      return false;
    }
  }

  function pushSupported() {
    return !!(navigator.serviceWorker && window.PushManager && window.Notification);
  }

  function urlBase64ToUint8Array(base64String) {
    var padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    var base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
    var raw = atob(base64);
    var output = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i += 1) output[i] = raw.charCodeAt(i);
    return output;
  }

  function registerWorker() {
    return navigator.serviceWorker.register("/sw.js", { scope: "/" }).then(function () {
      return navigator.serviceWorker.ready;
    });
  }

  function postJson(path, body) {
    return fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (data) {
        if (!response.ok) {
          var error = new Error(data.error || "Request failed");
          error.status = response.status;
          throw error;
        }
        return data;
      });
    });
  }

  function currentSubscription() {
    if (!navigator.serviceWorker) return Promise.resolve(null);
    return navigator.serviceWorker.getRegistration("/").then(function (registration) {
      if (!registration) return null;
      return registration.pushManager.getSubscription();
    });
  }

  function widgetMarkup(kind) {
    var compact = kind === "footer" ? " push-alerts-footer" : "";
    return (
      '<div class="push-alerts' + compact + '" data-push-kind="' + kind + '" hidden>' +
        '<p class="push-alerts-line">Optional browser alerts, sent only when a new Nova Thalen book is released.</p>' +
        '<div class="push-alerts-actions">' +
          '<button type="button" class="push-alerts-button" data-push-open>Get release alerts</button>' +
          '<p class="push-alerts-on" data-push-on hidden>Release alerts on <button type="button" class="push-alerts-off" data-push-off>Turn off</button></p>' +
        "</div>" +
        '<p class="push-alerts-help" data-push-help hidden></p>' +
      "</div>"
    );
  }

  function insertAfter(node, html) {
    var wrap = document.createElement("div");
    wrap.innerHTML = html;
    var el = wrap.firstChild;
    if (node && node.parentNode) node.parentNode.insertBefore(el, node.nextSibling);
    return el;
  }

  function mountWidgets() {
    var mounts = [];
    var home = document.querySelector("section.home-novella");
    var hero = document.querySelector("section.nl-hero");
    if (home) mounts.push({ node: home, kind: "signup" });
    if (hero) mounts.push({ node: hero, kind: "signup" });
    document.querySelectorAll("aside.newsletter, section.newsletter").forEach(function (block) {
      if (block.classList.contains("home-novella") || block.classList.contains("nl-signup")) return;
      mounts.push({ node: block, kind: "signup" });
    });
    var footer = document.querySelector("footer.site-footer .wrap");
    if (footer) mounts.push({ node: footer.querySelector(".footer-meta") || footer.lastElementChild, kind: "footer", host: footer });

    mounts.forEach(function (item) {
      var html = widgetMarkup(item.kind);
      var el;
      if (item.kind === "footer" && item.host) {
        var wrap = document.createElement("div");
        wrap.innerHTML = html;
        el = wrap.firstChild;
        var meta = item.host.querySelector(".footer-meta");
        if (meta) item.host.insertBefore(el, meta);
        else item.host.appendChild(el);
      } else {
        el = insertAfter(item.node, html);
      }
      if (el && !el.closest(".wrap")) {
        var shell = document.createElement("div");
        shell.className = "wrap";
        el.parentNode.insertBefore(shell, el);
        shell.appendChild(el);
      }
      if (el) widgets.push(el);
    });
  }

  function setHelp(text) {
    state.message = text || "";
    render();
  }

  function render() {
    widgets.forEach(function (root) {
      var openBtn = root.querySelector("[data-push-open]");
      var onLine = root.querySelector("[data-push-on]");
      var help = root.querySelector("[data-push-help]");
      var line = root.querySelector(".push-alerts-line");
      root.hidden = state.mode === "hidden";
      if (state.mode === "hidden") return;

      if (state.mode === "ios") {
        if (line) line.hidden = true;
        if (openBtn) openBtn.hidden = true;
        if (onLine) onLine.hidden = true;
        help.hidden = false;
        help.textContent = "On iPhone, add this site to your Home Screen first to get alerts";
        return;
      }

      if (line) line.hidden = false;
      if (state.mode === "on") {
        if (openBtn) openBtn.hidden = true;
        if (onLine) onLine.hidden = false;
      } else if (state.mode === "denied") {
        if (openBtn) openBtn.hidden = true;
        if (onLine) onLine.hidden = true;
      } else {
        if (openBtn) openBtn.hidden = false;
        if (onLine) onLine.hidden = true;
      }

      if (state.mode === "denied") {
        help.hidden = false;
        help.textContent = "Alerts are blocked in this browser. Allow notifications for this site in your browser settings, then reload the page.";
      } else if (state.message) {
        help.hidden = false;
        help.textContent = state.message;
      } else {
        help.hidden = true;
        help.textContent = "";
      }
    });
  }

  function subscribeFromClick() {
    if (state.busy) return;
    state.busy = true;
    setHelp("");
    Notification.requestPermission().then(function (permission) {
      if (permission !== "granted") {
        state.mode = permission === "denied" ? "denied" : "idle";
        state.busy = false;
        if (permission !== "denied") setHelp("Alerts were not turned on.");
        else render();
        return;
      }
      return registerWorker()
        .then(function (registration) {
          return registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY)
          });
        })
        .then(function (subscription) {
          var json = subscription.toJSON();
          return postJson("/api/subscribe", {
            endpoint: json.endpoint,
            keys: json.keys
          }).then(function () {
            state.mode = "on";
            state.busy = false;
            render();
          });
        })
        .catch(function () {
          state.busy = false;
          setHelp("Release alerts could not be turned on. Please try again.");
        });
    }).catch(function () {
      state.busy = false;
      setHelp("Release alerts could not be turned on. Please try again.");
    });
  }

  function bind(root) {
    var openBtn = root.querySelector("[data-push-open]");
    var offBtn = root.querySelector("[data-push-off]");

    openBtn.addEventListener("click", subscribeFromClick);

    offBtn.addEventListener("click", function () {
      if (state.busy) return;
      state.busy = true;
      currentSubscription().then(function (subscription) {
        var endpoint = subscription && subscription.endpoint;
        var stop = subscription ? subscription.unsubscribe() : Promise.resolve();
        return stop.then(function () {
          if (!endpoint) return;
          return postJson("/api/unsubscribe", { endpoint: endpoint });
        });
      }).then(function () {
        state.mode = "idle";
        state.busy = false;
        render();
      }).catch(function () {
        state.busy = false;
        setHelp("Release alerts could not be turned off. Please try again.");
      });
    });
  }

  function startUi() {
    if (isIos() && !isStandalone()) {
      mountWidgets();
      widgets.forEach(bind);
      state.mode = "ios";
      render();
      return;
    }
    if (!pushSupported()) return;

    mountWidgets();
    widgets.forEach(bind);

    if (Notification.permission === "denied") {
      state.mode = "denied";
      render();
      return;
    }

    currentSubscription().then(function (subscription) {
      if (subscription) {
        state.mode = "on";
        render();
        return registerWorker();
      }
      state.mode = "idle";
      render();
      return undefined;
    }).catch(function () {
      state.mode = "idle";
      render();
    });
  }

  function boot() {
    if (!featureEnabled()) return;
    backendReady().then(function (ok) {
      if (ok) startUi();
    }).catch(function () {
      /* Stay hidden if the health check fails. */
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
