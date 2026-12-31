/* Ballet with S.
   The Dancer Model */

(function () {
  "use strict";

  function drawDancer(a) {
    const female = a.gender === "female";
    const back = a.view === "back";
    const side = a.view === "side";

    const skin = a.skin;
    const hair = a.hair;
    const outfit = a.outfit;
    const tights = a.tights;
    const shoes = a.shoes;

    return `
    <svg viewBox="0 0 300 480"
      xmlns="http://www.w3.org/2000/svg"
      style="width:100%;max-width:290px;">

      <ellipse cx="150" cy="454"
        rx="65" ry="5"
        fill="#59454B" opacity=".09"/>

      <g stroke="#59454B"
         stroke-width=".7"
         stroke-linejoin="round">

        <!-- Legs -->
        <g fill="${tights}">
          <path d="M${side ? 141 : 119} 247
            Q112 283 130 329
            Q126 359 138 390
            L143 438 L153 438
            Q155 404 150 377
            L151 329 L150 251 Z"/>

          <path d="M${side ? 151 : 181} 247
            Q188 283 170 329
            Q174 359 162 390
            L157 438 L147 438
            Q145 404 150 377
            L149 329 L150 251 Z"/>
        </g>

        <!-- Slippers -->
        <g fill="${shoes}">
          <path d="M143 429 L153 430
            L150 447 Q133 454 111 449
            Q105 445 118 440 Z"/>

          <path d="M157 429 L147 430
            L150 447 Q167 454 189 449
            Q195 445 182 440 Z"/>
        </g>

        <!-- Neck -->
        <path fill="${skin}"
          d="M139 87 L137 113
          Q150 126 163 113
          L161 87 Z"/>

        <!-- Arms -->
        <g fill="${skin}">
          <path d="M${female ? 124 : 113} 111
            Q105 112 99 137
            L83 188 Q77 202 86 220
            L111 255 Q119 264 126 258
            Q128 254 120 247
            L100 211 Q96 204 101 192
            L128 140 Z"/>

          <path d="M${female ? 176 : 187} 111
            Q195 112 201 137
            L217 188 Q223 202 214 220
            L189 255 Q181 264 174 258
            Q172 254 180 247
            L200 211 Q204 204 199 192
            L172 140 Z"/>
        </g>

        <!-- Torso and outfit -->
        <path fill="${outfit}"
          d="M${female ? 124 : 113} 110
          Q137 105 140 114
          Q150 ${back ? 151 : 129} 160 114
          Q163 105 ${female ? 176 : 187} 110
          L${female ? 172 : 181} 155
          Q${female ? 161 : 172} 180 166 197
          Q${female ? 187 : 178} 225 180 250
          L150 ${female ? 275 : 250}
          L120 250
          Q${female ? 113 : 122} 225 134 197
          Q${female ? 139 : 128} 180 ${female ? 128 : 119} 155 Z"/>
        <!-- Ballet skirt -->
        ${a.skirtStyle === "wrap" ? `
          <g fill="${a.skirt}" opacity="0.85">
            <path d="M134 197 Q150 202 166 197
              Q180 240 195 280
              Q150 305 105 280
              Q122 235 134 197 Z"/>
            <path d="M166 199 Q148 244 112 283"
              fill="none" stroke-opacity="0.5"/>
          </g>
        ` : a.skirtStyle === "pull-on" ? `
          <g fill="${a.skirt}" opacity="0.85">
            <path d="M134 197 Q150 202 166 197
              L190 282 Q150 298 110 282 Z"/>
            <path d="M134 197 Q150 202 166 197
              L168 204 Q150 209 132 204 Z"/>
          </g>
        ` : ""}

        <!-- Faceless head -->
        <path fill="${skin}"
          d="${side
            ? "M130 57 Q132 35 153 38 Q171 40 172 65 L177 76 L170 79 Q173 94 158 101 Q136 102 130 82 Z"
            : "M128 57 Q128 33 150 33 Q172 33 172 57 L169 78 Q165 98 150 103 Q135 98 131 78 Z"}"/>

        <!-- Natural hair -->
        <path fill="${hair}"
          d="${back
            ? "M128 56 Q126 30 150 30 Q174 30 172 56 L169 82 Q150 97 131 82 Z"
            : "M128 65 Q120 36 144 30 Q174 24 174 60 Q160 55 151 43 Q143 56 128 65 Z"}"/>

        ${female ? `
          <ellipse
            cx="${side ? 128 : 150}"
            cy="${back ? 76 : 29}"
            rx="13" ry="12"
            fill="${hair}"/>
        ` : ""}

      </g>
    </svg>`;
  }

  window.BalletDancerModel = {
    draw: drawDancer
  };

})();
