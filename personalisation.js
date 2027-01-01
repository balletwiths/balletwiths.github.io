(function () {
  'use strict';

  const storageKey = 'balletWithS.personalisation';

  const defaults = {
    sparkles: true,
touchEffects: 'sparkles',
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
    document.body.dataset.touchEffects = settings.touchEffects || 'sparkles';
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
    } else if (name === 'touchEffects') {
      if (!['off', 'sparkles', 'feathers', 'both'].includes(value)) return;
    } else if (name === 'ornamentType') {
  if (!['pointe-shoes', 'rose', 'bow', 'none'].includes(value)) return;
} else if (name === 'laceStyle') {
  if (!['original', 'floral', 'scalloped', 'none'].includes(value)) return;
} else {
  if (!/^#[0-9a-f]{6}$/i.test(value)) return;
    }

    settings[name] = value;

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
        <div style="margin:20px auto; font-family:inherit;">
  <p id="touchEffectsLabel" data-i18n="touchEffects">Touch Effects</p>

  <select id="touchEffects" hidden style="display:none;">
    <option value="off" data-i18n="touchEffectsOff">None</option>
    <option value="sparkles" data-i18n="touchEffectsSparkles">Sparkles</option>
    <option value="feathers" data-i18n="touchEffectsFeathers">Swan feathers</option>
    <option value="both" data-i18n="touchEffectsBoth">Sparkles &amp; swan feathers</option>
  </select>

  <div id="touchEffectsMenu"
    role="group"
    aria-labelledby="touchEffectsLabel"
    style="display:grid; gap:8px; max-width:320px; margin:12px auto;">

    <button type="button" data-touch-mode="off" data-i18n="touchEffectsOff">None</button>

    <button type="button" data-touch-mode="sparkles" data-i18n="touchEffectsSparkles">Sparkles</button>

    <button type="button" data-touch-mode="feathers" data-i18n="touchEffectsFeathers">Swan feathers</button>

    <button type="button" data-touch-mode="both" data-i18n="touchEffectsBoth">Sparkles &amp; swan feathers</button>

  </div>
</div>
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
document.querySelectorAll('[data-touch-mode]').forEach(function (button) {
  const selected = button.dataset.touchMode === settings.touchEffects;
  button.setAttribute('aria-pressed', String(selected));
  button.style.fontFamily = 'inherit';
  button.style.background = selected ? 'var(--burgundy)' : 'var(--ivory)';
  button.style.color = selected ? 'var(--ivory)' : 'var(--text)';
  button.style.border = '1px solid var(--theme-border)';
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
        document.getElementById(name).value = settings[name];
      });
  }

  toggle.addEventListener('change', function () {
    updateSetting('sparkles', toggle.checked);
  });
document.querySelectorAll('[data-touch-mode]').forEach(function (button) {
  button.addEventListener('click', function () {
    updateSetting('touchEffects', button.dataset.touchMode);
    syncControls();
  });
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
    const restore = () => {
      restoreDefaults();
      refreshStudio();
      updateStudioPreview();
    };

    if (localStorage.getItem('skipResetConfirmation') === 'true') {
      restore();
      return;
    }

    const dialog = document.createElement('dialog');

    dialog.style.cssText = `
      width: 90%;
      max-width: 420px;
      padding: 24px;
      border: 1px solid var(--theme-border);
      border-radius: 12px;
      background: var(--ivory);
      color: var(--text);
      font-family: 'Cormorant Garamond', serif;
      text-align: center;
      box-sizing: border-box;
    `;

    dialog.innerHTML = `
      <h3 data-i18n="confirmResetTitle"
          style="color:var(--burgundy);">
        Restore defaults?
      </h3>
      <p data-i18n="confirmGlobalReset">
        Are you sure you want to restore all default settings?
      </p>
      <label style="display:block;margin:20px 0;">
        <input type="checkbox"
               style="accent-color:var(--burgundy);">
        <span data-i18n="dontAskAgain">
          Don't ask again
        </span>
      </label>
    `;

    dialog.appendChild(
      studioButton('Cancel', () => {
        dialog.close();
      }, 'cancel')
    );

    dialog.appendChild(
      studioButton('Restore defaults', () => {
        if (dialog.querySelector('input').checked) {
          localStorage.setItem('skipResetConfirmation', 'true');
        }
        restore();
        dialog.close();
      }, 'confirmRestoreDefaults')
    );

    dialog.addEventListener('close', () => {
      dialog.remove();
    });

    document.body.appendChild(dialog);
    dialog.showModal();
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
picker.addEventListener('click', function (event) {
  event.preventDefault();

  const dialog = document.createElement('dialog');

  dialog.style.cssText = `
    width:90%;
    max-width:420px;
    padding:24px;
    border:1px solid var(--theme-border);
    border-radius:12px;
    background:var(--ivory);
    color:var(--text);
    font-family:'Cormorant Garamond',serif;
    text-align:center;
    box-sizing:border-box;
  `;

  dialog.innerHTML = `
    <h3 data-i18n="selectStudioColour"
      style="color:var(--burgundy);">
      Select colour
    </h3>

    <div class="studioColourPalette"
  style="
    display:grid;
    grid-template-columns:repeat(6,1fr);
    gap:8px;
    margin:20px auto;
  ">
</div>

<div class="studioChosenColour"
  style="
    width:100%;
    height:65px;
    margin:15px auto;
    border:1px solid var(--theme-border);
    border-radius:8px;
  ">
</div>

<input type="hidden">

    <input type="text"
      maxlength="7"
      aria-label="HEX"
      style="
        font-family:inherit;
        font-size:20px;
        text-align:center;
        width:120px;
        padding:8px;
        color:var(--text);
        background:var(--ivory);
        border:1px solid var(--theme-border);
        border-radius:6px;
      ">
  `;

  const colour = dialog.querySelector('input[type="hidden"]');
const code = dialog.querySelector('input[type="text"]');
const palette = dialog.querySelector('.studioColourPalette');
const chosen = dialog.querySelector('.studioChosenColour');

function selectColour(value) {
  colour.value = value;
  code.value = value.toUpperCase();
  chosen.style.backgroundColor = value;
}

const colours = [
  '#FFFFFF', '#FDFBF7', '#F5E6EA',
  '#E8C4CE', '#C98FA3', '#90475D',
  '#FF0000', '#FF6600', '#FFD700',
  '#FFF4B8', '#B5C99A', '#008000',
  '#00FFFF', '#ADD8E6', '#6495ED',
  '#0000FF', '#C8A2C8', '#800080',
  '#FF00FF', '#FF69B4', '#FFC0CB',
  '#B99BA5', '#59454B', '#000000',
  '#D4AF37', '#C0C0C0', '#808080',
  '#D2B48C', '#A0522D', '#654321'
];

colours.forEach(value => {
  const swatch = document.createElement('button');

  swatch.type = 'button';
  swatch.title = value;
  swatch.setAttribute('aria-label', value);

  swatch.style.cssText = `
    width:100%;
    aspect-ratio:1;
    min-width:0;
    padding:0;
    margin:0;
    border:1px solid var(--theme-border);
    border-radius:6px;
    background:${value};
    cursor:pointer;
    font-family:inherit;
  `;

  swatch.addEventListener('click', () => {
    selectColour(value);
  });

  palette.appendChild(swatch);
});

selectColour(picker.value);

code.addEventListener('input', () => {
  const value = code.value.trim().replace(/^#/, '');

  if (/^[0-9A-Fa-f]{6}$/.test(value)) {
    colour.value = '#' + value;
    chosen.style.backgroundColor = colour.value;
  }
});

dialog.appendChild(
  studioButton('Return to default', () => {
    selectColour(defaults[picker.id]);
  }, 'returnToDefault')
);

  dialog.appendChild(
    studioButton('Cancel', () => {
      dialog.close();
    }, 'cancel')
  );

  dialog.appendChild(
    studioButton('Set colour', () => {
      const value = code.value.trim().replace(/^#/, '');

      if (!/^[0-9A-Fa-f]{6}$/.test(value)) return;

      picker.value = '#' + value;
      updateSetting(picker.id, picker.value);
      syncHex();
      updateStudioPreview();
      dialog.close();
    }, 'setStudioColour')
  );

  dialog.addEventListener('close', () => {
    dialog.remove();
  });

  document.body.appendChild(dialog);
  window.BalletLanguage?.applyLanguage();
  dialog.showModal();
});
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
  // Personalisation Studio upgrades

const presetStorageKey = storageKey + '.presets';

const readyPresets = {
  'Original Studio': { ...defaults },

  'Sugar Plum': {
    ...defaults,
    themePrimary: '#79516F',
    themeBackground: '#FCF7FB',
    themePanel: '#EFE1ED',
    themeText: '#513D50',
    themeBorder: '#B69AB5',
    sparkleColor: '#FFF0FF',
    sparkleGlow: '#E4B8F0',
    sparkleGlowOuter: '#B77AC9',
    ornamentColor: '#C6A0C9',
    ornamentAccent: '#F0DDF1',
    ornamentOutline: '#79516F',
    rosePetalColor: '#C9A3D5',
    roseLeafColor: '#A99BBE',
    roseOutlineColor: '#79516F',
    bowColor: '#DCC6E7',
    bowOutlineColor: '#79516F',
    laceColor: '#EAD6E9'
  },

  'Snow Queen': {
    ...defaults,
    themePrimary: '#526D86',
    themeBackground: '#F8FBFD',
    themePanel: '#E5EDF5',
    themeText: '#394C60',
    themeBorder: '#A6B9CC',
    sparkleColor: '#FFFFFF',
    sparkleGlow: '#DDEEFF',
    sparkleGlowOuter: '#A9C9EB',
    ornamentColor: '#BCCFE2',
    ornamentAccent: '#F1F7FC',
    ornamentOutline: '#526D86',
    rosePetalColor: '#DCEAF5',
    roseLeafColor: '#AEC5D6',
    roseOutlineColor: '#526D86',
    bowColor: '#BCCFE2',
    bowOutlineColor: '#526D86',
    laceColor: '#E5EDF5'
  },

  'Rose Adagio': {
    ...defaults,
    themePrimary: '#A05D73',
    themeBackground: '#FFF9FA',
    themePanel: '#F6E1E7',
    themeText: '#624650',
    themeBorder: '#C9A0AD',
    ornamentType: 'rose',
    rosePetalColor: '#D99BAF',
    roseLeafColor: '#A5B49B',
    roseOutlineColor: '#96566C',
    bowColor: '#E9BBC9',
    bowOutlineColor: '#96566C',
    laceColor: '#F5DCE4'
  },

  'Swan Lake': {
    ...defaults,
    themePrimary: '#343D50',
    themeBackground: '#FAFAFC',
    themePanel: '#E8E9EF',
    themeText: '#353744',
    themeBorder: '#A7A9B7',
    sparkleColor: '#FFFFFF',
    sparkleGlow: '#D9DDEB',
    sparkleGlowOuter: '#A8B1CA',
    ornamentColor: '#E0E2EB',
    ornamentAccent: '#FFFFFF',
    ornamentOutline: '#697184',
    rosePetalColor: '#E0E2EB',
    roseLeafColor: '#A8B1CA',
    roseOutlineColor: '#697184',
    bowColor: '#D9DDEB',
    bowOutlineColor: '#697184',
    laceColor: '#E8E9EF'
  },

  'Golden Waltz': {
    ...defaults,
    themePrimary: '#806039',
    themeBackground: '#FFFCF5',
    themePanel: '#F3E8D3',
    themeText: '#594631',
    themeBorder: '#C5AF89',
    sparkleColor: '#FFF9E5',
    sparkleGlow: '#FFD98A',
    sparkleGlowOuter: '#E8B85C',
    ornamentColor: '#DCC49D',
    ornamentAccent: '#FFF0D5',
    ornamentOutline: '#9B794D',
    rosePetalColor: '#E8C994',
    roseLeafColor: '#B5B18A',
    roseOutlineColor: '#9B794D',
    bowColor: '#F1DFC0',
    bowOutlineColor: '#9B794D',
    laceColor: '#F1DFC0'
  }
};

let savedPresets = {};

try {
  savedPresets = Object.assign(
    Object.create(null),
    JSON.parse(
      localStorage.getItem(presetStorageKey)
    ) || {}
  );
} catch (error) {
  savedPresets = Object.create(null);
}

function refreshStudio() {
  syncControls();

  container.querySelectorAll(
    'input[type="color"]'
  ).forEach(picker => {
    const hex = picker.nextElementSibling;

    if (hex && hex.type === 'text') {
      hex.value =
        settings[picker.id].toUpperCase();
    }
  });
}

function studioButton(label, action, key) {
  const button = document.createElement('button');

  button.type = 'button';
  button.textContent = label;
  button.style.cssText = `
  font-family: 'Cormorant Garamond', serif;
  font-size: 17px;
  font-weight: 500;
  background: var(--burgundy);
  color: var(--ivory);
  border: none;
  border-radius: 8px;
  padding: 12px 18px;
  margin: 6px 4px;
  max-width: 100%;
  min-height: 44px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
`;

  if (key) {
    button.dataset.i18n = key;
  }

  button.addEventListener('click', action);

  return button;
}

// Individual panel resets

const panelGroups = [
  [
    'sparkles',
    'sparkleColor',
    'sparkleGlow',
    'sparkleGlowOuter'
  ],
  [
    'themePrimary',
    'themeBackground',
    'themePanel',
    'themeText',
    'themeBorder'
  ],
  [
    'ornamentType',
    'ornamentColor',
    'ornamentAccent',
    'ornamentOutline',
    'rosePetalColor',
    'roseLeafColor',
    'roseOutlineColor',
    'bowColor',
    'bowOutlineColor'
  ],
  [
    'laceStyle',
    'laceColor'
  ]
];

const originalPanels = Array.from(
  container.querySelectorAll('.panel')
);

originalPanels.forEach((panel, index) => {
  const keys = panelGroups[index];

  if (!keys) return;
  panel.appendChild(
  studioButton('Apply changes', () => {
    applySettings();
    saveSettings();
    updateStudioPreview();
  }, 'applyStudioChanges')
);
panel.appendChild(
  studioButton('Save preset', () => {
    const dialog = document.createElement('dialog');

    dialog.style.cssText = `
      width:90%;
      max-width:420px;
      padding:24px;
      border:1px solid var(--theme-border);
      border-radius:12px;
      background:var(--ivory);
      color:var(--text);
      font-family:'Cormorant Garamond',serif;
      text-align:center;
      box-sizing:border-box;
    `;

    dialog.innerHTML = `
      <h3 data-i18n="saveStudioPreset"
        style="color:var(--burgundy);">
        Save current preset
      </h3>

      <p data-i18n="enterStudioPresetName">
        Enter a name for your preset:
      </p>

      <input type="text"
        placeholder="Preset name"
        data-i18n-placeholder="studioPresetName"
        style="font-family:inherit;
        font-size:18px;
        width:100%;
        padding:12px;
        margin-bottom:16px;
        box-sizing:border-box;
        background:var(--ivory);
        color:var(--text);
        border:1px solid var(--theme-border);
        border-radius:8px;">
    `;

    const nameInput = dialog.querySelector('input');

    dialog.appendChild(
      studioButton('Cancel', () => {
        dialog.close();
      }, 'cancel')
    );

    dialog.appendChild(
      studioButton('Save preset', () => {
        const name = nameInput.value.trim();

        if (!name) {
          nameInput.focus();
          return;
        }

        presetPanel.querySelector(
          '#studioPresetName'
        ).value = name;

        dialog.close();

        presetPanel.querySelector(
          '#savePresetActions button'
        ).click();

      }, 'saveStudioPreset')
    );

    dialog.addEventListener('close', () => {
      dialog.remove();
    });

    document.body.appendChild(dialog);
    window.BalletLanguage?.applyLanguage();
    dialog.showModal();

  }, 'saveStudioPreset')
);
  panel.appendChild(
    studioButton(
      'Restore panel defaults',
      () => {
  const restore = () => {
    keys.forEach(key => {
      settings[key] = defaults[key];
    });
    refreshStudio();
    applySettings();
saveSettings();
updateStudioPreview();
  };

  if (localStorage.getItem('skipResetConfirmation') === 'true') {
    restore();
    return;
  }

  const dialog = document.createElement('dialog');

  dialog.style.cssText = `
    width: 90%;
    max-width: 420px;
    padding: 24px;
    border: 1px solid var(--theme-border);
    border-radius: 12px;
    background: var(--ivory);
    color: var(--text);
    font-family: 'Cormorant Garamond', serif;
    text-align: center;
    box-sizing: border-box;
  `;

  dialog.innerHTML = `
    <h3 data-i18n="confirmResetTitle"
        style="color:var(--burgundy);">
      Restore defaults?
    </h3>
    <p data-i18n="confirmPanelReset">
      Are you sure you want to restore the default settings for this panel?
    </p>
    <label style="display:block;margin:20px 0;">
      <input type="checkbox"
             style="accent-color:var(--burgundy);">
      <span data-i18n="dontAskAgain">
        Don't ask again
      </span>
    </label>
  `;

  dialog.appendChild(
    studioButton('Cancel', () => {
      dialog.close();
    }, 'cancel')
  );

  dialog.appendChild(
    studioButton('Restore defaults', () => {
      if (dialog.querySelector('input').checked) {
        localStorage.setItem('skipResetConfirmation', 'true');
      }
      restore();
      dialog.close();
    }, 'confirmRestoreDefaults')
  );

  dialog.addEventListener('close', () => {
    dialog.remove();
  });

  document.body.appendChild(dialog);
window.BalletLanguage?.applyLanguage();
dialog.showModal();
},
      'restorePanelDefaults'
    )
  );
});

// Ready-to-use and saved presets

const presetPanel = document.createElement('div');

presetPanel.className = 'panel';
presetPanel.style.textAlign = 'center';
presetPanel.style.marginBottom = '20px';

presetPanel.innerHTML = `
  <h3 data-i18n="studioPresets">
    Studio presets
  </h3>

  <select id="readyStudioPreset"
    style="font-family:inherit;max-width:100%;">
  </select>

  <div id="readyPresetActions"></div>

  <h3 data-i18n="myStudioPresets">
    My saved presets
  </h3>

  <input id="studioPresetName"
    type="text"
placeholder="Preset name"
data-i18n-placeholder="studioPresetName"
    style="font-family:inherit;max-width:100%;">

  <div id="savePresetActions"></div>

  <select id="savedStudioPreset"
    style="font-family:inherit;max-width:100%;">
  </select>

  <div id="savedPresetActions"></div>
`;

container.prepend(presetPanel);

const readySelect = presetPanel.querySelector(
  '#readyStudioPreset'
);

const savedSelect = presetPanel.querySelector(
  '#savedStudioPreset'
);

const presetTranslationKeys = {
  'Original Studio defaults': 'presetOriginal',
  'Sugar Plum': 'presetSugarPlum',
  'Snow Queen': 'presetSnowQueen',
  'Rose Adagio': 'presetRoseAdagio',
  'Swan Lake': 'presetSwanLake',
  'Golden Waltz': 'presetGoldenWaltz'
};

Object.keys(readyPresets).forEach(name => {
  const option = new Option(name, name);

  if (presetTranslationKeys[name]) {
    option.dataset.i18n = presetTranslationKeys[name];
  }

  readySelect.add(option);
});
const lastAppliedPreset = localStorage.getItem(
  'balletActiveStudioPreset'
);

if (
  lastAppliedPreset &&
  Object.prototype.hasOwnProperty.call(
    readyPresets, lastAppliedPreset
  )
) {
  readySelect.value = lastAppliedPreset;
}
function refreshSavedPresets() {
  savedSelect.replaceChildren();

  Object.keys(savedPresets).forEach(name => {
    savedSelect.add(new Option(name, name));
  });
}

function persistPresets() {
  try {
    localStorage.setItem(
      presetStorageKey,
      JSON.stringify(savedPresets)
    );
    return true;
  } catch (error) {
    alert(
  window.BalletLanguage?.translate('unableToSavePresets')
  ?? 'Unable to save presets.'
);
    return false;
  }
}

presetPanel.querySelector(
  '#readyPresetActions'
).appendChild(
  studioButton('Apply preset', () => {
    const selectedPreset = readyPresets[readySelect.value];

if (!selectedPreset) {
  alert(
  window.BalletLanguage?.translate('studioPresetNotFound')
  ?? 'Preset not found.'
);
  return;
}

settings = {
  ...defaults,
  ...selectedPreset,
  touchEffects: settings.touchEffects
};
const appliedPresetName = readySelect.value;

localStorage.setItem(
  'balletActiveStudioPreset',
  appliedPresetName
);

refreshStudio();
readySelect.value = appliedPresetName;
applySettings();
saveSettings();
updateStudioPreview();
  }, 'applyStudioPreset')
);

presetPanel.querySelector(
  '#savePresetActions'
).appendChild(
  studioButton('Save current preset', () => {
  const input = presetPanel.querySelector(
    '#studioPresetName'
  );

  const name = input.value.trim();

  if (!name) return;

  const presetToSave = { ...settings };

  const savePreset = () => {
    const previous = savedPresets[name];

    savedPresets[name] = presetToSave;

    if (!persistPresets()) {
      if (previous) {
        savedPresets[name] = previous;
      } else {
        delete savedPresets[name];
      }
      return;
    }

    refreshSavedPresets();
    savedSelect.value = name;
    input.value = '';
  };

  if (!Object.prototype.hasOwnProperty.call(
    savedPresets, name
  )) {
    savePreset();
    return;
  }

  const dialog = document.createElement('dialog');

  dialog.style.cssText = `
    width: 90%;
    max-width: 420px;
    padding: 24px;
    border: 1px solid var(--theme-border);
    border-radius: 12px;
    background: var(--ivory);
    color: var(--text);
    font-family: 'Cormorant Garamond', serif;
    text-align: center;
    box-sizing: border-box;
  `;

  dialog.innerHTML = `
    <h3 data-i18n="confirmReplacePresetTitle"
        style="color:var(--burgundy);">
      Replace preset?
    </h3>
    <p data-i18n="confirmReplacePresetText">
      Are you sure you want to replace this saved preset?
    </p>
  `;

  dialog.appendChild(
    studioButton('Cancel', () => {
      dialog.close();
    }, 'cancel')
  );

  dialog.appendChild(
    studioButton('Replace preset', () => {
      savePreset();
      dialog.close();
    }, 'replaceStudioPreset')
  );

  dialog.addEventListener('close', () => {
    dialog.remove();
  });

  document.body.appendChild(dialog);
  window.BalletLanguage?.applyLanguage();
  dialog.showModal();
}, 'saveStudioPreset')
);
const savedActions = presetPanel.querySelector(
  '#savedPresetActions'
);

savedActions.appendChild(
  studioButton('Load preset', () => {
    const preset = savedPresets[savedSelect.value];

    if (!preset) return;

    settings = {
  ...defaults,
  ...preset,
  touchEffects: settings.touchEffects
};
    refreshStudio();
applySettings();
saveSettings();
updateStudioPreview();
  }, 'loadStudioPreset')
);

savedActions.appendChild(
  studioButton('Delete preset', () => {
    const name = savedSelect.value;

    if (!name) return;

    const dialog = document.createElement('dialog');

    dialog.style.cssText = `
      width: 90%;
      max-width: 420px;
      padding: 24px;
      border: 1px solid var(--theme-border);
      border-radius: 12px;
      background: var(--ivory);
      color: var(--text);
      font-family: 'Cormorant Garamond', serif;
      text-align: center;
      box-sizing: border-box;
    `;

    dialog.innerHTML = `
      <h3 data-i18n="confirmDeletePresetTitle"
    style="color:var(--burgundy);">
  Delete preset?
</h3>
<p data-i18n="confirmDeletePresetText">
  Are you sure you want to delete this saved preset?
</p>
    `;

    dialog.appendChild(
      studioButton('Cancel', () => {
        dialog.close();
      }, 'cancel')
    );

    dialog.appendChild(
      studioButton('Delete preset', () => {
        const previous = savedPresets[name];

        delete savedPresets[name];

        if (!persistPresets()) {
          savedPresets[name] = previous;
          return;
        }

        refreshSavedPresets();
        dialog.close();
      }, 'deleteStudioPreset')
    );

    dialog.addEventListener('close', () => {
      dialog.remove();
    });

    document.body.appendChild(dialog);
window.BalletLanguage?.applyLanguage();
dialog.showModal();
  }, 'deleteStudioPreset')
);

refreshSavedPresets();
  function createStudioPicker(select) {
  const wrapper = document.createElement('div');
  wrapper.style.cssText = `
    position:relative;
    width:100%;
    max-width:320px;
    margin:12px auto;
    font-family:inherit;
  `;

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.style.cssText = `
    width:100%;
    padding:12px;
    font-family:inherit;
    font-size:1.1em;
    background:var(--ivory);
    color:var(--burgundy);
    border:1px solid var(--theme-border);
    border-radius:6px;
  `;

  const menu = document.createElement('div');
  menu.hidden = true;
  menu.style.cssText = `
    background:var(--ivory);
    border:1px solid var(--theme-border);
    border-radius:6px;
    margin-top:6px;
    padding:6px;
    font-family:inherit;
  `;

  function refreshPicker() {
    const selected = select.options[select.selectedIndex];
    trigger.textContent = selected
      ? selected.textContent + ' ▾'
      : '—';

    trigger.disabled = !select.options.length;
    menu.replaceChildren();

    Array.from(select.options).forEach(option => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = option.textContent;

      button.style.cssText = `
        display:block;
        width:100%;
        padding:10px;
        margin:4px 0;
        font-family:inherit;
        font-size:1.1em;
        border:1px solid var(--theme-border);
        border-radius:4px;
        background:var(--ivory);
        color:var(--burgundy);
      `;

      if (option.selected) {
        button.style.background = 'var(--burgundy)';
        button.style.color = 'var(--ivory)';
      }

      button.addEventListener('click', () => {
        select.value = option.value;
        select.dispatchEvent(new Event('change', {
          bubbles:true
        }));
        menu.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
        refreshPicker();
        trigger.focus();
      });

      menu.appendChild(button);
    });
  }

  trigger.setAttribute('aria-expanded', 'false');

  trigger.addEventListener('click', () => {
    refreshPicker();
    menu.hidden = !menu.hidden;
    trigger.setAttribute('aria-expanded', String(!menu.hidden));
  });

  wrapper.append(trigger, menu);
  select.after(wrapper);
  select.style.display = 'none';

  new MutationObserver(refreshPicker).observe(select, {
    childList:true,
    subtree:true,
    characterData:true,
    attributes:true
  });

  select.addEventListener('change', refreshPicker);
  refreshPicker();
}

createStudioPicker(readySelect);
createStudioPicker(savedSelect);

// Interactive live preview

const previewPanel = document.createElement('div');

previewPanel.className = 'panel';
previewPanel.style.cssText = `
  text-align:center;
  margin-bottom:20px;
  font-family:'Cormorant Garamond',serif;
`;

previewPanel.innerHTML = `
  <h3 data-i18n="studioLivePreview">
    Live preview
  </h3>

  <div style="
    background:var(--ivory);
    border:1px solid var(--theme-border);
    border-radius:6px;
    overflow:hidden;
    color:var(--text);
  ">

    <div style="
      background:var(--burgundy);
      color:var(--ivory);
      padding:18px;
      font-size:26px;
    ">
      Ballet with S.
    </div>

    <div style="
      padding:20px;
      background:var(--pink);
      margin:15px;
      border:1px solid var(--theme-border);
    ">

      <div id="studioPreviewOrnament"
        style="
          width:75px;
          height:75px;
          margin:0 auto 10px;
          background-size:contain;
          background-repeat:no-repeat;
          background-position:center;
        ">
      </div>

      <div data-i18n="studioPreviewText">
        Grace · Knowledge · Artistry
      </div>

      <div id="studioPreviewSparkle"
        style="font-size:30px;margin:10px;">
        ✦
      </div>

    </div>
  </div>
`;

const previewDialog = document.createElement('dialog');

previewDialog.style.cssText = `
  width: 90%;
  max-width: 480px;
  max-height: 85dvh;
  overflow-y: auto;
  padding: 16px;
  border: 1px solid var(--theme-border);
  border-radius: 12px;
  background: var(--ivory);
  color: var(--text);
  font-family: 'Cormorant Garamond', serif;
  box-sizing: border-box;
  text-align: center;
`;

previewDialog.appendChild(previewPanel);

previewDialog.appendChild(
  studioButton('Close preview', () => {
    previewDialog.close();
  }, 'closeStudioPreview')
);

container.appendChild(previewDialog);

originalPanels.forEach((panel, index) => {
  if (!panelGroups[index]) return;

  panel.appendChild(
    studioButton('Preview', () => {
      updateStudioPreview();
      previewDialog.showModal();
    }, 'openStudioPreview')
  );
});

function updateStudioPreview() {
  previewPanel.style.setProperty('--burgundy', settings.themePrimary);
previewPanel.style.setProperty('--ivory', settings.themeBackground);
previewPanel.style.setProperty('--pink', settings.themePanel);
previewPanel.style.setProperty('--text', settings.themeText);
previewPanel.style.setProperty('--theme-border', settings.themeBorder);
  const ornament = previewPanel.querySelector(
    '#studioPreviewOrnament'
  );

  ornament.style.display =
    settings.ornamentType === 'none'
      ? 'none' : 'block';
const ornamentType = settings.ornamentType;

const previewPalettes = {
  'pointe-shoes': {
    '#DAB9C4': settings.ornamentColor,
    '#EFD9DF': settings.ornamentAccent,
    '#986073': settings.ornamentOutline
  },
  rose: {
    '#D5A9B7': settings.rosePetalColor,
    '#DAB9C4': settings.roseLeafColor,
    '#986073': settings.roseOutlineColor
  },
  bow: {
    '#DAB9C4': settings.bowColor,
    '#986073': settings.bowOutlineColor
  }
};

const previewRequest = Symbol();
ornament.previewRequest = previewRequest;
ornament.style.backgroundImage = 'none';

if (previewPalettes[ornamentType]) {
  const palette = previewPalettes[ornamentType];

  fetch(ornamentType + '.svg')
    .then(response => {
      if (!response.ok) throw new Error('SVG unavailable');
      return response.text();
    })
    .then(svg => {
      if (ornament.previewRequest !== previewRequest) return;

      svg = svg.replace(
        /#[0-9a-f]{6}\b/gi,
        colour => palette[colour.toUpperCase()] || colour
      );

      ornament.style.backgroundImage =
        'url("data:image/svg+xml,' +
        encodeURIComponent(svg) + '")';
    })
    .catch(error => console.warn('Preview ornament:', error));
}
  const sparkle = previewPanel.querySelector(
    '#studioPreviewSparkle'
  );

  sparkle.style.visibility =
    settings.sparkles ? 'visible' : 'hidden';

  sparkle.style.color = settings.sparkleColor;

  sparkle.style.textShadow =
    '0 0 5px ' + settings.sparkleGlow +
    ', 0 0 12px ' + settings.sparkleGlowOuter;
}

container.addEventListener(
  'input', updateStudioPreview
);

container.addEventListener(
  'change', updateStudioPreview
);

container.addEventListener(
  'click', () => {
    queueMicrotask(updateStudioPreview);
  }
);

updateStudioPreview();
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
