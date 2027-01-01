(function () {
  'use strict';

  const storageKey = 'balletWithS.personalisation';

  const defaults = {
    sparkles: true,
    sparkleColor: '#FFF9E5',
    sparkleGlow: '#FFD98A',
    sparkleGlowOuter: '#E8B85C'
  };

  let settings = { ...defaults };

  try {
    const saved = JSON.parse(
      localStorage.getItem(storageKey)
    );

    if (saved && typeof saved === 'object') {
      settings = { ...defaults, ...saved };
    }
  } catch (error) {
    console.warn('Unable to load preferences.', error);
  }

  function applySettings() {
    document.body.classList.toggle(
      'sparkles-off',
      !settings.sparkles
    );

    const root = document.documentElement;

    root.style.setProperty(
      '--sparkle-color',
      settings.sparkleColor
    );

    root.style.setProperty(
      '--sparkle-glow',
      settings.sparkleGlow
    );

    root.style.setProperty(
      '--sparkle-glow-outer',
      settings.sparkleGlowOuter
    );
  }

  function saveSettings() {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(settings)
      );
    } catch (error) {
      console.warn('Unable to save preferences.', error);
    }
  }

  function updateSetting(name, value) {
    if (!Object.prototype.hasOwnProperty.call(defaults, name)) {
      return;
    }

    if (name === 'sparkles') {
      if (typeof value !== 'boolean') return;
    } else {
      if (!/^#[0-9a-f]{6}$/i.test(value)) return;
    }

    settings[name] = value;
    applySettings();
    saveSettings();
  }

  function restoreDefaults() {
    settings = { ...defaults };
    applySettings();
    saveSettings();
  }

  window.BalletPersonalisation = {
    update: updateSetting,
    reset: restoreDefaults,
    getSettings: function () {
      return { ...settings };
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      applySettings
    );
  } else {
    applySettings();
  }
})();
