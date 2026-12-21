/**
 * Lightweight SPA navigation helper using the browser History API.
 * Supports clean public routes (/privacy-policy, /terms, /data-deletion)
 * as well as homepage hash links (/#services, /#contact, etc.).
 */
export function navigateTo(to, event) {
  if (event) {
    // Allow Ctrl/Cmd/Middle-click or target="_blank" to open normally
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
  }

  let url;
  try {
    url = new URL(to, window.location.origin);
  } catch {
    return;
  }

  // Only allow same-origin HTTP(S) SPA navigation
  if (
    url.origin !== window.location.origin ||
    (url.protocol !== "http:" && url.protocol !== "https:")
  ) {
    return;
  }

  const currentPath = normalizePath(window.location.pathname);
  const targetPath = normalizePath(url.pathname);

  if (currentPath !== targetPath || window.location.hash !== url.hash) {
    window.history.pushState({}, "", `${url.pathname}${url.hash}`);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }

  if (url.hash) {
    const id = url.hash.replace("#", "");
    // Defer slightly if switching from a legal route back to home
    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 40);
    });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export function normalizePath(pathname) {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}
