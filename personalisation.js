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
function buildPersonalisationControls() {
  const container = document.getElementById(
    'personalisationControls'
  );

  if (!container) return;

  container.style.fontFamily =
    "'Cormorant Garamond', serif";

  container.innerHTML = `
    <div class="panel" style="text-align:center;">
      <h3 data-i18n="sparkles">Sparkles</h3>

      <label>
        <input type="checkbox" id="sparklesToggle">
        <span data-i18n="enableSparkles">Enable sparkles</span>
      </label>

      <p>
        <label for="sparkleColor" data-i18n="sparkleColor">Sparkle colour</label>
        <input type="color" id="sparkleColor">
      </p>

      <p>
        <label for="sparkleGlow" data-i18n="sparkleGlow">Inner glow</label>
        <input type="color" id="sparkleGlow">
      </p>

      <p>
        <label for="sparkleGlowOuter" data-i18n="sparkleGlowOuter">Outer glow</label>
        <input type="color" id="sparkleGlowOuter">
      </p>

      <button type="button" id="resetPersonalisation"
        data-i18n="restoreDefaults"
        style="font-family:inherit;">
        Restore defaults
      </button>
    </div>
  `;

  const toggle = document.getElementById('sparklesToggle');

  function syncControls() {
    toggle.checked = settings.sparkles;

    ['sparkleColor', 'sparkleGlow', 'sparkleGlowOuter']
      .forEach(function (name) {
        document.getElementById(name).value = settings[name];
      });
  }

  toggle.addEventListener('change', function () {
    updateSetting('sparkles', toggle.checked);
  });

  ['sparkleColor', 'sparkleGlow', 'sparkleGlowOuter']
    .forEach(function (name) {
      document.getElementById(name)
        .addEventListener('input', function (event) {
          updateSetting(name, event.target.value);
        });
    });

  document.getElementById('resetPersonalisation')
    .addEventListener('click', function () {
      restoreDefaults();
      syncControls();
    });

  syncControls();
}
  function initialisePersonalisation() {
  applySettings();
  buildPersonalisationControls();
}

if (document.readyState === 'loading') {
  document.addEventListener(
    'DOMContentLoaded',
    initialisePersonalisation
  );
} else {
  initialisePersonalisation();
}
})();
