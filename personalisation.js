(function () {
  'use strict';

  const storageKey = 'balletWithS.personalisation';

  const defaults = {
    sparkles: true,
    sparkleColor: '#FFF9E5',
    sparkleGlow: '#FFD98A',
    sparkleGlowOuter: '#E8B85C',
themePrimary: '#90475D',
themeBackground: '#FDFBF7',
themePanel: '#F5E6EA',
themeText: '#59454B',
themeBorder: '#B99BA5',
ornamentType: 'pointe-shoes',
ornamentColor: '#DAB9C4',
ornamentAccent: '#EFD9DF',
ornamentOutline: '#986073',
rosePetalColor: '#D5A9B7',
roseLeafColor: '#DAB9C4',
roseOutlineColor: '#986073',
bowColor: '#DAB9C4',
    bowOutlineColor: '#986073',
laceStyle: 'original',
laceColor: '#EFD9DF'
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
root.style.setProperty('--burgundy', settings.themePrimary);
root.style.setProperty('--ivory', settings.themeBackground);
root.style.setProperty('--pink', settings.themePanel);
root.style.setProperty('--text', settings.themeText);
root.style.setProperty('--theme-border', settings.themeBorder);

const themeMeta = document.querySelector('meta[name="theme-color"]');

if (themeMeta) {
  themeMeta.setAttribute('content', settings.themePrimary);
}
    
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
    root.dataset.ornament = settings.ornamentType;
root.dataset.lace = settings.laceStyle;

root.style.setProperty('--ornament-color', settings.ornamentColor);
root.style.setProperty('--ornament-accent', settings.ornamentAccent);
root.style.setProperty('--ornament-outline', settings.ornamentOutline);

root.style.setProperty('--rose-petal', settings.rosePetalColor);
root.style.setProperty('--rose-leaf', settings.roseLeafColor);
root.style.setProperty('--rose-outline', settings.roseOutlineColor);

root.style.setProperty('--bow-color', settings.bowColor);
root.style.setProperty('--lace-color', settings.laceColor);
      const ornamentPalettes = {
    'pointe-shoes': {
      '#DAB9C4': settings.ornamentColor,
      '#EFD9DF': settings.ornamentAccent,
      '#986073': settings.ornamentOutline
    },
    'rose': {
      '#D5A9B7': settings.rosePetalColor,
      '#DAB9C4': settings.roseLeafColor,
      '#986073': settings.roseOutlineColor
    },
    'bow': {
      '#DAB9C4': settings.bowColor,
'#986073': settings.bowOutlineColor
    }
  };

  Object.entries(ornamentPalettes).forEach(([name, palette]) => { 
    fetch(name + '.svg')
      .then(response => {
        if (!response.ok) throw new Error('SVG unavailable');
        return response.text();
      })
      .then(svg => {
        if (Object.entries(palette).some(
          ([key, value]) => ornamentPalettes[name][key] !== ({
            'pointe-shoes': {
              '#DAB9C4': settings.ornamentColor,
              '#EFD9DF': settings.ornamentAccent,
              '#986073': settings.ornamentOutline
            },
            'rose': {
              '#D5A9B7': settings.rosePetalColor,
              '#DAB9C4': settings.roseLeafColor,
              '#986073': settings.roseOutlineColor
            },
            'bow': {
              '#DAB9C4': settings.bowColor,
'#986073': settings.bowOutlineColor
            }
          })[name][key]
        )) return;

        svg = svg.replace(
          /#[0-9a-f]{6}\b/gi,
          colour => palette[colour.toUpperCase()] || colour
        );

        root.style.setProperty(
          '--ornament-' + name + '-image',
          'url("data:image/svg+xml,' +
          encodeURIComponent(svg) + '")'
        );
      })
      .catch(error => console.warn('Ornament:', error));
  });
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
} else if (name === 'ornamentType') {
  if (!['pointe-shoes', 'rose', 'bow', 'none'].includes(value)) return;
} else if (name === 'laceStyle') {
  if (!['original', 'floral', 'scalloped', 'none'].includes(value)) return;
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
</div>

<div class="panel" style="text-align:center; margin-top:20px; font-family:'Cormorant Garamond',serif;">

  <h3 data-i18n="themeColours">Studio colours</h3>

  <p>
    <label for="themePrimary" data-i18n="themePrimary">Primary colour</label>
    <input type="color" id="themePrimary">
  </p>

  <p>
    <label for="themeBackground" data-i18n="themeBackground">Background colour</label>
    <input type="color" id="themeBackground">
  </p>

  <p>
    <label for="themePanel" data-i18n="themePanel">Panel colour</label>
    <input type="color" id="themePanel">
  </p>

  <p>
    <label for="themeText" data-i18n="themeText">Text colour</label>
    <input type="color" id="themeText">
  </p>

  <p>
    <label for="themeBorder" data-i18n="themeBorder">Border colour</label>
    <input type="color" id="themeBorder">
  </p>
  </div>

<div class="panel" style="margin-top:20px; font-family:'Cormorant Garamond',serif;">
  <h3 data-i18n="decorativeOrnaments">Decorative ornaments</h3>

  <p>
    <select id="ornamentType" style="font-family:inherit;">
      <option value="pointe-shoes" data-i18n="pointeShoes">Pointe shoes</option>
      <option value="rose" data-i18n="rose">Rose</option>
      <option value="bow" data-i18n="bow">Bow</option>
      <option value="none" data-i18n="none">None</option>
    </select>
  </p>

  <p>
    <label for="ornamentColor" data-i18n="ornamentColor">Shoe colour</label>
    <input type="color" id="ornamentColor">
  </p>

  <p>
    <label for="ornamentAccent" data-i18n="ornamentAccent">Shoe accent</label>
    <input type="color" id="ornamentAccent">
  </p>

  <p>
    <label for="ornamentOutline" data-i18n="ornamentOutline">Shoe outline</label>
    <input type="color" id="ornamentOutline">
  </p>

  <p>
    <label for="rosePetalColor" data-i18n="rosePetalColor">Rose petals</label>
    <input type="color" id="rosePetalColor">
  </p>

  <p>
    <label for="roseLeafColor" data-i18n="roseLeafColor">Rose leaves</label>
    <input type="color" id="roseLeafColor">
  </p>

  <p>
    <label for="roseOutlineColor" data-i18n="roseOutlineColor">Rose outline</label>
    <input type="color" id="roseOutlineColor">
  </p>

  <p>
    <label for="bowColor" data-i18n="bowColor">Bow colour</label>
    <input type="color" id="bowColor">
  </p>
  <p>
  <label for="bowOutlineColor" data-i18n="bowOutlineColor">Bow outline</label>
  <input type="color" id="bowOutlineColor">
</p>
</div>

<div class="panel" style="margin-top:20px; font-family:'Cormorant Garamond',serif;">
  <h3 data-i18n="decorativeLace">Decorative lace</h3>

  <p>
    <select id="laceStyle" style="font-family:inherit;">
      <option value="original" data-i18n="originalLace">Original lace</option>
      <option value="floral" data-i18n="floralLace">Floral lace</option>
      <option value="scalloped" data-i18n="scallopedLace">Scalloped lace</option>
      <option value="none" data-i18n="none">None</option>
    </select>
  </p>

  <p>
    <label for="laceColor" data-i18n="laceColor">Lace colour</label>
    <input type="color" id="laceColor">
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

    [
  'sparkleColor',
  'sparkleGlow',
  'sparkleGlowOuter',
  'themePrimary',
  'themeBackground',
  'themePanel',
  'themeText',
  'themeBorder',
'ornamentType',
'ornamentColor',
'ornamentAccent',
'ornamentOutline',
'rosePetalColor',
'roseLeafColor',
'roseOutlineColor',
'bowColor',
      'bowOutlineColor',
'laceStyle',
'laceColor'
]
      .forEach(function (name) {
        document.getElementById(name).value = settings[name];
      });
  }

  toggle.addEventListener('change', function () {
    updateSetting('sparkles', toggle.checked);
  });

  [
  'sparkleColor',
  'sparkleGlow',
  'sparkleGlowOuter',
  'themePrimary',
  'themeBackground',
  'themePanel',
  'themeText',
'themeBorder',
'ornamentType',
'ornamentColor',
'ornamentAccent',
'ornamentOutline',
'rosePetalColor',
'roseLeafColor',
'roseOutlineColor',
'bowColor',
    'bowOutlineColor',
'laceStyle',
'laceColor'
]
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
    container.querySelectorAll('input[type="color"]').forEach(function (picker) {
      const hex = document.createElement('input');

      hex.type = 'text';
      hex.maxLength = 7;
      hex.spellcheck = false;
      hex.autocomplete = 'off';
      hex.dir = 'ltr';
      hex.value = settings[picker.id].toUpperCase();

      hex.setAttribute('aria-label', 'HEX — ' + picker.id);

      hex.style.cssText = `
        width: 90px;
        padding: 6px;
        margin-left: 8px;
        border: 1px solid var(--theme-border);
        border-radius: 6px;
        background: var(--ivory);
        color: var(--text);
        font-family: 'Cormorant Garamond', serif;
        font-size: 16px;
        text-align: center;
        box-sizing: border-box;
        vertical-align: middle;
      `;

      picker.insertAdjacentElement('afterend', hex);

      function syncHex() {
        hex.value = settings[picker.id].toUpperCase();
      }

      picker.addEventListener('input', syncHex);
      picker.addEventListener('change', syncHex);

      hex.addEventListener('input', function () {
        const value = hex.value.trim().replace(/^#/, '');

        if (/^[0-9A-Fa-f]{6}$/.test(value)) {
          picker.value = '#' + value;
          updateSetting(picker.id, picker.value);
        }
      });

      hex.addEventListener('blur', syncHex);

      hex.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
          event.preventDefault();
          hex.blur();
        }
      });

      document.getElementById('resetPersonalisation')
        .addEventListener('click', syncHex);
    });
  syncControls();
}
  function initialisePersonalisation() {
  applySettings();
  buildPersonalisationControls();
  window.BalletLanguage?.applyLanguage();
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
