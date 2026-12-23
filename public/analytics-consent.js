(() => {
  if (location.protocol !== 'https:' || location.hostname !== 'piuraplazadearmas.com') return;

  const controls = document.querySelector('[data-analytics-preferences]');
  if (!controls) return;

  const preferenceKey = 'piuraplazadearmas.analytics-consent.v1';
  const vetoKey = '__Host-piura-analytics-denied';
  const disableKey = 'ga-disable-G-HXM22WWPKP';
  const buttons = controls.querySelectorAll('button[data-analytics-choice]');
  const status = controls.querySelector('[role="status"]');
  const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel(preferenceKey) : null;
  let frame;
  let active = true;
  let saveFailed = false;
  let pageViewQueued = false;

  function hasVeto() {
    return document.cookie.split(';').some((item) => item.trim() === vetoKey + '=1');
  }

  function setVeto(denied) {
    try {
      const value = denied ? '1; Max-Age=31536000' : '; Max-Age=0';
      document.cookie = vetoKey + '=' + value + '; Path=/; Secure; SameSite=Lax';
      return hasVeto() === denied;
    } catch {
      return false;
    }
  }

  function readChoice() {
    try {
      if (hasVeto()) return 'denied';
      return window.localStorage.getItem(preferenceKey);
    } catch {
      return null;
    }
  }

  function persistChoice(choice) {
    try {
      window.localStorage.setItem(preferenceKey, choice);
      if (window.localStorage.getItem(preferenceKey) !== choice) throw new Error('Preference was not saved');
      return choice === 'denied' || !hasVeto() || setVeto(false);
    } catch {
      return choice === 'denied' && setVeto(true);
    }
  }

  function stopFrame() {
    if (!frame) return;
    const previous = frame;
    frame = undefined;
    try {
      const child = previous.contentWindow;
      if (child) {
        child[disableKey] = true;
        child.piuraAnalytics?.stop();
      }
    } catch {
      // An unexpected frame origin still needs to be removed.
    } finally {
      previous.remove();
    }
  }

  function clearMeasurementCookies() {
    for (const name of ['_ga', '_ga_HXM22WWPKP']) {
      const expired = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax';
      try {
        document.cookie = expired;
        document.cookie = expired + '; Domain=' + location.hostname;
      } catch {
        // The frame has already stopped if the browser blocks cookie access.
      }
    }
  }

  function isAllowed() {
    return active && !saveFailed && readChoice() === 'granted';
  }

  function startFrame() {
    if (frame) return;
    const next = document.createElement('iframe');
    next.hidden = true;
    next.title = 'Google Analytics';
    next.src = '/_analytics/';
    next.referrerPolicy = 'no-referrer';
    frame = next;
    next.addEventListener('load', () => {
      if (frame !== next) return;
      if (!isAllowed() || !next.contentWindow?.piuraAnalytics) {
        stopFrame();
        return;
      }
      next.contentWindow.piuraAnalytics.start({
        isAllowed,
        pageTitle: document.title,
        pageLocation: location.origin + location.pathname,
        pageReferrer: document.referrer,
        queuePageView: !pageViewQueued,
        onPageViewQueued: () => { pageViewQueued = true; },
      });
    }, { once: true });
    document.body.append(next);
  }

  function refreshChoice() {
    const choice = saveFailed ? null : readChoice();
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.analyticsChoice === choice));
    }
    status.textContent = saveFailed
      ? controls.dataset.unavailable
      : choice === 'granted' ? controls.dataset.on : controls.dataset.off;

    if (active && choice === 'granted') {
      startFrame();
    } else {
      stopFrame();
      if (choice !== 'granted') {
        pageViewQueued = false;
        clearMeasurementCookies();
      }
    }
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const choice = button.dataset.analyticsChoice;
      if (choice === 'denied') stopFrame();
      saveFailed = !persistChoice(choice);
      refreshChoice();
      if (!saveFailed) channel?.postMessage('choice-changed');
    });
  }

  channel?.addEventListener('message', refreshChoice);
  window.addEventListener('storage', (event) => {
    if (event.key === preferenceKey || event.key === null) refreshChoice();
  });
  window.addEventListener('focus', refreshChoice);
  window.addEventListener('pagehide', () => {
    active = false;
    stopFrame();
  });
  window.addEventListener('pageshow', () => {
    active = true;
    refreshChoice();
  });
  refreshChoice();
  controls.hidden = false;
})();
