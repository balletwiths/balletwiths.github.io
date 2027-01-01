/* Ballet with S.
   The Dressing Room */

(function () {
  "use strict";

  const storageKey = "balletWithS.dancer";

  const defaults = {
    gender: "female",
    skin: "#E5BD9D",
    hair: "#493026",
    outfit: "#76283F",
     skirt: "#76283F",
skirtStyle: "none",
    tights: "#EBC5CE",
    shoes: "#D6A4AF",
    view: "front"
  };

  const palettes = {
    skin: [
      "#F5DCCB",
      "#E5BD9D",
      "#C99A72",
      "#AA7651",
      "#805039",
      "#4C3026"
    ],
    hair: [
      "#211C19",
      "#493026",
      "#79513A",
      "#A05230",
      "#D9BA79",
      "#A4A09D",
      "#EEE9DF"
    ],
    outfit: [
      "#76283F",
      "#171717",
      "#F4F0E7",
      "#D9A5B5",
      "#A99ABB",
      "#A8B9CE",
      "#839B89",
      "#24354D",
      "#AF554F",
      "#C7B6A1"
    ],
     skirt: [
  "#76283F",
  "#171717",
  "#F4F0E7",
  "#D9A5B5",
  "#A99ABB",
  "#A8B9CE",
  "#839B89",
  "#24354D",
  "#AF554F",
  "#C7B6A1"
],
    tights: [
      "#EBC5CE",
      "#F4F0E7",
      "#171717",
      "#B6B6B6",
      "#E5BD9D",
      "#805039"
    ],
    shoes: [
      "#D6A4AF",
      "#171717",
      "#F4F0E7",
      "#C99A72",
      "#805039"
    ]
  };

  function validate(settings) {
    const result = { ...defaults };

    if (!settings || typeof settings !== "object") {
      return result;
    }

    if (["female", "male"].includes(settings.gender)) {
      result.gender = settings.gender;
    }

    if (["front", "side", "back"].includes(settings.view)) {
      result.view = settings.view;
    }

    ["skin", "hair"].forEach(function (key) {
      if (palettes[key].includes(settings[key])) {
        result[key] = settings[key];
      }
    });

    ["outfit", "skirt", "tights", "shoes"].forEach(function (key) {
      if (/^#[0-9a-f]{6}$/i.test(settings[key])) {
        result[key] = settings[key];
      }
    });
if (["none", "wrap", "pull-on"].includes(settings.skirtStyle)) {
  result.skirtStyle = settings.skirtStyle;
}
     
    return result;
  }

  function load() {
    try {
      return validate(
        JSON.parse(localStorage.getItem(storageKey))
      );
    } catch (error) {
      return { ...defaults };
    }
  }

  let dancer = load();

  function save() {
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify(dancer)
      );
      return true;
    } catch (error) {
      return false;
    }
  }

  function notify() {
    document.dispatchEvent(
      new CustomEvent("dancerAppearanceChanged", {
        detail: { ...dancer }
      })
    );
  }

  function update(key, value) {
    dancer = validate({
      ...dancer,
      [key]: value
    });

    notify();
    return { ...dancer };
  }

  function reset() {
    dancer = { ...defaults };
    notify();
    return { ...dancer };
  }

  window.BalletDressingRoom = {
    defaults: { ...defaults },
    palettes: palettes,
    getAppearance: function () {
      return { ...dancer };
    },
    update: update,
    save: save,
    reset: reset
  };

})();

/* Dressing Room interface */

(function () {
  const room = document.getElementById("dressingRoomControls");
  const api = window.BalletDressingRoom;

  if (!room || !api) return;

  const style = document.createElement("style");

  style.textContent = `
    #practice details,
    #practice details summary,
    #dressingRoomControls,
    #dressingRoomControls button,
    #dressingRoomControls select {
      font-family: 'Cormorant Garamond', serif;
    }

    #dressingRoomControls {
      font-size: 19px;
      text-align: center;
    }

    .dr-group {
      margin: 6px 0;
    }

    .dr-label {
      display: block;
      color: var(--burgundy);
      font-size: 21px;
      font-weight: 600;
      margin-bottom: 4px;
    }

    .dr-options {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
      gap: 6px;
    }
#dressingRoomControls #drCategories {
  display: flex;
  flex-wrap: nowrap;
  justify-content: center;
  gap: 4px;
  margin: 6px 0;
}

#dressingRoomControls #drCategories .dr-button {
  flex: 1 1 0;
  min-width: 0;
  height: 44px;
  padding: 6px 2px;
  display: flex;
  align-items: center;
  justify-content: center;
}

#dressingRoomControls #drCategories .dr-button svg {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}
    #dressingRoomControls .dr-swatch {
      width: 36px;
      height: 36px;
      min-width: 36px;
      padding: 0;
      border-radius: 50%;
      border: 1px solid #B58D99;
      cursor: pointer;
    }

    #dressingRoomControls .dr-selected {
      outline: 2px solid var(--burgundy);
      outline-offset: 3px;
    }

    #dressingRoomControls .dr-button {
      background: var(--ivory);
      color: var(--burgundy);
      border: 1px solid var(--burgundy);
      border-radius: 5px;
      padding: 10px 16px;
      font-size: 19px;
      cursor: pointer;
    }

    #dressingRoomControls .dr-active,
    #dressingRoomControls .dr-save {
      background: var(--burgundy);
      color: white;
    }

    #dressingRoomControls input[type="color"] {
      width: 36px;
      height: 36px;
      padding: 2px;
      background: var(--ivory);
      border: 1px solid #B58D99;
      border-radius: 5px;
      cursor: pointer;
    }

.dr-preview {
  background: var(--ivory);
  border: 1px solid #D8B5C0;
  border-radius: 8px;
  padding: 6px;
  margin: 6px 0;
  color: var(--burgundy);
  font-style: italic;
  display: flex;
  justify-content: center;
  align-items: center;
}

.dr-preview svg {
  display: block;
  width: auto !important;
  height: 34dvh !important;
  max-width: 100%;
  max-height: 300px;
  touch-action: none;
}

    .dr-status {
      min-height: 26px;
      color: var(--burgundy);
      font-size: 17px;
    }
    #drColours .dr-group .dr-options {
  flex-wrap: nowrap;
  justify-content: flex-start;
  overflow-x: auto;
  padding: 6px;
  max-width: 100%;
  box-sizing: border-box;
  touch-action: pan-x;
}

#drColours .dr-swatch,
#drColours input[type="color"] {
  flex-shrink: 0;
}

#dressingRoomControls .dr-button {
  padding: 5px 10px;
  font-size: 16px;
}

#dressingRoomControls .dr-label {
  font-size: 17px;
  margin-bottom: 2px;
}

.dr-preview svg {
  height: 26dvh !important;
  max-height: 240px;
}

#dressingRoomControls .dr-status {
  min-height: 0;
  margin: 4px 0;
}
  `;

  document.head.appendChild(style);

  const names = {
    skin: "Skin tone",
    hair: "Natural hair colour",
    outfit: "Leotard / shirt",
     skirt: "Skirt colour",
    tights: "Tights",
    shoes: "Ballet slippers"
  };

  const colourNames = {
    skin: [
      "Very fair", "Fair", "Medium",
      "Tan", "Deep", "Very deep"
    ],
    hair: [
      "Black", "Dark brown", "Light brown",
      "Auburn", "Blonde", "Grey", "White"
    ]
  };

  function render() {
    const dancer = api.getAppearance();

    room.innerHTML = `
      <div class="dr-preview" id="dancerPreview">
        ${window.BalletDancerModel.draw(dancer)}
      </div>
      <div class="dr-group">
        
        <div class="dr-options" id="drGender"></div>
      </div>
      <div class="dr-options" id="drCategories">
<button type="button" class="dr-button" data-part="skin" aria-label="Skin" title="Skin"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><ellipse cx="12" cy="12" rx="7" ry="9"/><path d="M9 10h1 M14 10h1 M12 11l-1 3h2 M9 16q3 2 6 0"/></svg></button>

<button type="button" class="dr-button" data-part="hair" aria-label="Hair" title="Hair"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><circle cx="12" cy="4" r="3"/><path d="M5 15C2 3 22 3 19 15L12 10Z M6 15q0 7 6 7t6-7"/></svg></button>

<button type="button" class="dr-button" data-part="outfit" aria-label="Outfit" title="Outfit"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><path d="M6 2h3q3 7 6 0h3l-1 7 3 7-8 6-8-6 3-7Z"/></svg></button>

<button type="button" class="dr-button" data-part="skirt" aria-label="Skirt" title="Skirt"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><path d="M8 3h8l1 4 5 13Q12 23 2 20L7 7Z M7 7h10 M12 7l5 14"/></svg></button>

<button type="button" class="dr-button" data-part="tights" aria-label="Tights" title="Tights"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><path d="M5 2h14l-1 9-2 11h-4V9l-1 13H7L5 11Z M5 5h14"/></svg></button>

<button type="button" class="dr-button" data-part="shoes" aria-label="Shoes" title="Shoes"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" aria-hidden="true"><path d="M6 8Q1 13 3 22h7q2-9-1-14Z M15 8q-3 5-1 14h7q2-9-3-14Z M5 8l13-6 M19 8L6 2 M3 18h7 M14 18h7"/></svg></button>
</div>
<div id="drColours"></div>
      <div class="dr-group">
        <span class="dr-label" data-i18n="drViewingAngle">Viewing angle</span>
        <div class="dr-options" id="drView"></div>
      </div>
      <div class="dr-options">
        <button type="button" class="dr-button dr-save"
          id="drSave" data-i18n="drSave">Save my dancer</button>
        <button type="button" class="dr-button"
          id="drReset" data-i18n="drReset">Restore defaults</button>
      </div>
      <p class="dr-status" id="drStatus"
        role="status"></p>
    `;

    function choices(id, key, values) {
      const container = document.getElementById(id);

      values.forEach(function (value) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "dr-button";
        button.textContent = key === "gender"
  ? (value === "female" ? "♀" : "♂")
  : value.charAt(0).toUpperCase() + value.slice(1);

         if (key === "view") {
  button.setAttribute(
    "data-i18n",
    "dr" + value.charAt(0).toUpperCase() + value.slice(1)
  );
         }

         if (key === "skirtStyle") {
  button.setAttribute("data-i18n", {
    none: "drNoSkirt",
    wrap: "drWrapSkirt",
    "pull-on": "drPullOnSkirt"
  }[value]);
         }

button.setAttribute("aria-label", value);

        const selected = dancer[key] === value;

        button.setAttribute("aria-pressed", selected);

        if (selected) {
          button.classList.add("dr-active");
        }

        button.onclick = function () {
          api.update(key, value);
          render();
        };

        container.appendChild(button);
      });
    }

    choices("drGender", "gender", ["female", "male"]);
    choices("drView", "view", ["front", "side", "back"]);

    const activePart = room.dataset.activePart || "outfit";

room.querySelectorAll("#drCategories button").forEach(function (button) {
  const selected = button.dataset.part === activePart;

  button.classList.toggle("dr-active", selected);
  button.setAttribute("aria-pressed", selected);

  button.onclick = function () {
    room.dataset.activePart = button.dataset.part;
    render();
  };
});
if (activePart === "skirt") {
  const styles = document.createElement("div");
  styles.className = "dr-options";
  styles.id = "drSkirtStyles";
  document.getElementById("drColours").appendChild(styles);

  choices("drSkirtStyles", "skirtStyle", ["none", "wrap", "pull-on"]);
}
Object.keys(names).filter(function (key) {
  return key === activePart;
}).forEach(function (key) {
      const group = document.createElement("div");
      group.className = "dr-group";

      const label = document.createElement("span");
      label.className = "dr-label";
      label.textContent = names[key];
   label.setAttribute("data-i18n", {
  skin: "drSkinTone",
  hair: "drHairColour",
  outfit: "drOutfitColour",
  skirt: "drSkirtColour",
  tights: "drTights",
  shoes: "drBalletSlippers"
}[key]);

      const options = document.createElement("div");
      options.className = "dr-options";

      api.palettes[key].forEach(function (colour, index) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "dr-swatch";
        button.style.backgroundColor = colour;

        const fallbackName = colourNames[key]?.[index] || colour;

const colourKey = "drColour_" + key + "_" + index;

const translatedName = window.BalletLanguage?.translate(colourKey);

const name = translatedName && translatedName !== colourKey
  ? translatedName
  : fallbackName;

button.title = name;

button.setAttribute(
  "aria-label", names[key] + ": " + name
);

        const selected =
          dancer[key].toLowerCase() === colour.toLowerCase();

        button.setAttribute("aria-pressed", selected);

        if (selected) {
          button.classList.add("dr-selected");
        }

        button.onclick = function () {
          api.update(key, colour);
          render();
        };

        options.appendChild(button);
      });

      if (["outfit", "skirt", "tights", "shoes"].includes(key)) {
        const picker = document.createElement("input");

        picker.type = "color";
        picker.value = dancer[key];
        const customColourKey = "drCustomColour";

const customColourText =
  window.BalletLanguage?.translate(customColourKey);

picker.title =
  customColourText && customColourText !== customColourKey
    ? customColourText
    : "Choose a custom colour";

picker.setAttribute("aria-label", picker.title);

        picker.oninput = function () {
          api.update(key, picker.value);
        };

        picker.onchange = function () {
          render();
        };

        options.appendChild(picker);
      }

      group.appendChild(label);
      group.appendChild(options);

      document.getElementById("drColours")
        .appendChild(group);
    });

    document.getElementById("drSave").onclick = function () {
      const saved = api.save();

const status = document.getElementById("drStatus");

status.setAttribute(
  "data-i18n",
  saved ? "drSaved" : "drSaveError"
);

status.textContent = saved
  ? "Your dancer has been saved."
  : "Unable to save on this device.";
       if (window.BalletLanguage) {
  window.BalletLanguage.applyLanguage();
       }
    };

    document.getElementById("drReset").onclick = function () {
      api.reset();
      render();

const status = document.getElementById("drStatus");

status.setAttribute("data-i18n", "drRestored");

status.textContent =
  "Default appearance restored. Save to keep it.";
       if (window.BalletLanguage) {
  window.BalletLanguage.applyLanguage();
       }
    };
  if (window.BalletLanguage) {
  window.BalletLanguage.applyLanguage();
  }
  }

  render();

})();
