(function () {
  'use strict';

  const toggle = document.getElementById('musicToggle');
  if (!toggle) return;

  const tracks = [];

  const style = document.createElement('style');

  style.textContent = `
    #musicPanel {
      position: fixed;
      top: 0;
      right: 0;
      width: 290px;
      max-width: 85vw;
      height: 100dvh;
      padding: 70px 20px 30px;
      background: var(--ivory);
      color: var(--burgundy);
      border-left: 4px double var(--burgundy);
      box-sizing: border-box;
      overflow-y: auto;
      z-index: 1250;
      box-shadow: 0 0 0 100vmax rgba(0,0,0,.35);
      font-family: 'Cormorant Garamond', serif;
      text-align: center;
    }

    #musicPanel[hidden] {
      display: none !important;
    }

    #musicPanel button,
    #musicPanel select,
    #musicPanel input {
      font-family: inherit;
    }

    #musicClose {
      position: absolute;
      top: 16px;
      right: 16px;
      width: 44px;
      height: 44px;
      background: transparent;
      border: none;
      color: var(--burgundy);
      font-size: 24px;
      cursor: pointer;
    }

    #musicPanel h2 {
      font-size: 30px;
      font-weight: 500;
      font-style: italic;
      margin: 20px 0;
    }

    #musicPanel select {
      width: 100%;
      padding: 10px;
      margin: 8px 0;
      background: var(--ivory);
      color: var(--burgundy);
      border: 1px solid var(--theme-border);
      border-radius: 6px;
      font-size: 19px;
    }

    #musicPanel label {
      display: block;
      font-size: 20px;
      margin-top: 20px;
    }

    #musicControls {
      display: flex;
      justify-content: center;
      gap: 12px;
      margin: 24px 0;
    }

    #musicControls button {
      background: transparent;
      color: var(--burgundy);
      border: 1px solid var(--theme-border);
      border-radius: 50%;
      width: 44px;
      height: 44px;
      font-size: 20px;
      cursor: pointer;
    }

    #musicPanel input[type="range"] {
      width: 100%;
      accent-color: var(--burgundy);
    }

    #musicStatus {
      font-size: 18px;
      font-style: italic;
      margin: 20px 0;
    }
  `;

  document.head.appendChild(style);

  const panel = document.createElement('aside');

  panel.id = 'musicPanel';
  panel.hidden = true;
  panel.setAttribute('aria-label', 'Music player');

  panel.innerHTML = `
    <button id="musicClose"
      type="button"
      aria-label="Close music player">×</button>

    <span role="img"
      aria-label="Ballet with S."
      style="
        display:inline-block;
        width:100%;
        max-width:240px;
        height:100px;
        background:var(--burgundy);
        mask:url('ballet-with-s.ivory.png')
          center / contain no-repeat;
        -webkit-mask:url('ballet-with-s.ivory.png')
          center / contain no-repeat;
      ">
    </span>

    
<h2 data-i18n="music">Music Studio</h2>

<p data-i18n="musicStudioIntro"
   style="font-size:19px;font-style:italic;">
  A little music for your ballet world.
</p>

<label for="musicComposer"
       data-i18n="musicComposer">Composer</label>

<select id="musicComposer">
  <option value="all"
          data-i18n="musicAllComposers">All composers</option>
</select>

<label for="musicTrack"
       data-i18n="musicComposition">Composition</label>

<select id="musicTrack">
  <option value=""
          data-i18n="musicChooseComposition">Choose a composition</option>
</select>

<div id="musicStatus" data-i18n="musicNoSelection">
  No composition selected
</div>

<div id="musicControls">
  <button id="musicPrevious"
          type="button"
          aria-label="Previous track">⏮</button>

  <button id="musicPlay"
          type="button"
          aria-label="Play">▶</button>

  <button id="musicNext"
          type="button"
          aria-label="Next track">⏭</button>
</div>

<label for="musicVolume"
       data-i18n="musicVolume">Volume</label>

<input id="musicVolume"
       type="range"
       min="0"
       max="1"
       step="0.01"
       value="0.5">


    <div style="margin-top:30px;">
      <span role="img"
        aria-label="Yours, S."
        style="
          display:inline-block;
          width:160px;
          max-width:80%;
          height:80px;
          background:var(--burgundy);
          mask:url('yours-s.burgundy.png')
            center / contain no-repeat;
          -webkit-mask:url('yours-s.burgundy.png')
            center / contain no-repeat;
        ">
      </span>
    </div>
  `;

  document.body.appendChild(panel);

  const audio = new Audio();
  audio.preload = 'none';
  audio.volume = 0.5;

  const composer = panel.querySelector('#musicComposer');
  const trackSelect = panel.querySelector('#musicTrack');
  const play = panel.querySelector('#musicPlay');
  const status = panel.querySelector('#musicStatus');
  const volume = panel.querySelector('#musicVolume');

  let filteredTracks = [];
  let currentIndex = -1;

  function setPanel(open) {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));

    if (open) {
      panel.querySelector('#musicClose').focus();
    } else {
      toggle.focus();
    }
  }

  toggle.addEventListener('click', () => {
    setPanel(panel.hidden);
  });

  panel.querySelector('#musicClose')
    .addEventListener('click', () => {
      setPanel(false);
    });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !panel.hidden) {
      setPanel(false);
    }
  });

  function refreshComposers() {
    const composers = [...new Set(
      tracks.map(track => track.composer)
    )].sort();

    composers.forEach(name => {
      composer.add(new Option(name, name));
    });
  }

  function refreshTracks() {
    filteredTracks = tracks.filter(track =>
      composer.value === 'all' ||
      track.composer === composer.value
    );

    const placeholder = new Option(
  'Choose a composition', ''
);

placeholder.dataset.i18n = 'musicChooseComposition';

trackSelect.replaceChildren(placeholder);

window.BalletLanguage?.applyLanguage();

    filteredTracks.forEach((track, index) => {
      trackSelect.add(
        new Option(track.title, String(index))
      );
    });

    currentIndex = -1;
  }

  function setMusicStatus(key, fallback) {
  status.dataset.i18n = key;
  status.dataset.i18nFallback = fallback;
  status.textContent =
    window.BalletLanguage?.translate(key) || fallback;
}

function loadTrack(index, autoplay = false) {
  if (!filteredTracks[index]) return;

  currentIndex = index;

  const track = filteredTracks[index];

  audio.src = track.src;
  trackSelect.value = String(index);

  status.removeAttribute('data-i18n');
  status.removeAttribute('data-i18n-fallback');

  status.textContent =
    track.composer + ' · ' + track.title;

  if (autoplay) startPlayback();
}

async function startPlayback() {
  if (!audio.getAttribute('src')) {
    setMusicStatus(
      'musicChooseFirst',
      'Choose a composition first.'
    );
    return;
  }

  try {
    await audio.play();
  } catch (error) {
    setMusicStatus(
      'musicPlaybackError',
      'Unable to play this composition.'
    );
  }
}

composer.addEventListener('change', () => {
  audio.pause();
  audio.removeAttribute('src');
  audio.load();

  setMusicStatus(
    'musicNoSelection',
    'No composition selected'
  );

  refreshTracks();
});

trackSelect.addEventListener('change', () => {
  if (trackSelect.value !== '') {
    loadTrack(Number(trackSelect.value));
  } else {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    currentIndex = -1;

    setMusicStatus(
      'musicNoSelection',
      'No composition selected'
    );
  }
});

  play.addEventListener('click', () => {
    if (audio.paused) {
      startPlayback();
    } else {
      audio.pause();
    }
  });

  function translateMusicControls() {
  const t = (key, fallback) => {
    const value = window.BalletLanguage?.translate(key);
    return value && value !== key ? value : fallback;
  };

  toggle.setAttribute(
    'aria-label', t('musicOpen', 'Open music player')
  );

  panel.querySelector('#musicClose').setAttribute(
    'aria-label', t('musicClose', 'Close music player')
  );

  panel.querySelector('#musicPrevious').setAttribute(
    'aria-label', t('musicPrevious', 'Previous track')
  );

  panel.querySelector('#musicNext').setAttribute(
    'aria-label', t('musicNext', 'Next track')
  );

  play.setAttribute(
    'aria-label',
    audio.paused
      ? t('musicPlay', 'Play')
      : t('musicPause', 'Pause')
  );
}

audio.addEventListener('play', () => {
  play.textContent = 'Ⅱ';
  translateMusicControls();
});

audio.addEventListener('pause', () => {
  play.textContent = '▶';
  translateMusicControls();
});

const musicLanguageObserver = new MutationObserver(
  translateMusicControls
);

musicLanguageObserver.observe(document.documentElement, {
  attributes: true,
  attributeFilter: ['lang']
});

translateMusicControls();

document.addEventListener(
  'DOMContentLoaded', translateMusicControls
);

  function changeTrack(direction) {
    if (!filteredTracks.length) return;

    const next = currentIndex === -1
      ? 0
      : (currentIndex + direction +
        filteredTracks.length) % filteredTracks.length;

    loadTrack(next, true);
  }

  panel.querySelector('#musicPrevious')
    .addEventListener('click', () => changeTrack(-1));

  panel.querySelector('#musicNext')
    .addEventListener('click', () => changeTrack(1));

  audio.addEventListener('ended', () => changeTrack(1));

  volume.addEventListener('input', () => {
    audio.volume = Number(volume.value);
  });

  window.BalletMusic = {
    pause: () => audio.pause()
  };

  refreshComposers();
  refreshTracks();

})();
