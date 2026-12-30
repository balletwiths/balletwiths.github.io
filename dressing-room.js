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

    ["outfit", "tights", "shoes"].forEach(function (key) {
      if (/^#[0-9a-f]{6}$/i.test(settings[key])) {
        result[key] = settings[key];
      }
    });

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
