// Bé Brain 02 (vàng mật, kính xanh, má hồng) — port of shared-artifact/mindtoburn-motion-v2/brain.js, unchanged drawing.
export function brain(x: number, y: number, size: number, t = 0, pose = "story", voice = 0, side = -1, clock = 0, point = false): string {
  const wave = Math.sin(t * Math.PI * 2);
  const look = point && t < 0.77;
  const aha = pose === "aha" || (pose === "story" && t >= 0.52 && t < 0.69);
  const blink = (pose === "blink" || pose === "story") && Math.abs(((clock + 0.55) % 3.38) - 1.83) < 0.061;
  const nod = pose === "nod" || pose === "story" ? Math.sin(Math.PI * Math.max(0, Math.min(1, (t - 0.4) / 0.15))) : 0;
  const eye = (k: number) =>
    `<g transform="translate(${k * 32} 4)"><circle r="27" fill="#fff7da" stroke="#176347" stroke-width="6"/>${
      blink
        ? '<path d="M-8 2Q0 -6 8 2" fill="none" stroke="#18362d" stroke-width="5"/>'
        : `<ellipse cx="${look ? side * 6 : 0}" cy="${aha ? -3 : 0}" rx="5.5" ry="8" fill="#18362d"/>`
    }</g>`;
  return `<g transform="translate(${x} ${y + size * 0.014 * wave}) scale(${size / 200})" stroke-linecap="round" stroke-linejoin="round">
<g fill="#ffae24" stroke="#18362d" stroke-width="4"><ellipse cx="-24" cy="78" rx="16" ry="10"/><ellipse cx="24" cy="78" rx="16" ry="10"/></g>
<path d="M-20 54Q-55 42 -70 65L-57 68L-60 80Q-40 82 -24 66" fill="#52be81" stroke="#18362d" stroke-width="4"/>
<rect x="-43" y="43" width="86" height="33" rx="17" fill="#289864" stroke="#18362d" stroke-width="4"/>
<g transform="translate(0 ${nod * 7}) rotate(${look ? side * 5 + wave * 2 : aha ? 4 : wave * 1.6})">
<path d="M0 -58C-17 -84 -58 -73 -61 -45C-85 -42 -95 -16 -83 3C-92 39 -57 59 -28 56Q0 65 28 56C57 59 92 39 83 3C95 -16 85 -42 61 -45C58 -73 17 -84 0 -58Z" fill="#ffbc45" stroke="#18362d" stroke-width="5"/>
<path d="M-75 13Q-68 -31 -24 -22Q0 -16 24 -22Q68 -31 75 13Q73 52 25 54Q0 61 -25 54Q-73 52 -75 13" fill="#ffdd88"/>
<path d="M-46 -45Q-40 -58 -26 -55" stroke="#fff2bd" stroke-width="8" fill="none"/>
<path d="M-9 5Q0 -2 9 5" stroke="#176347" stroke-width="6" fill="none"/>
${eye(-1)}${eye(1)}
<g fill="#ff9670"><ellipse cx="-54" cy="30" rx="9" ry="5"/><ellipse cx="54" cy="30" rx="9" ry="5"/></g>
${
  voice > 0.12
    ? `<ellipse cx="0" cy="36" rx="${7 + 6 * voice}" ry="${2 + 9 * voice}" fill="#18362d"/><ellipse cx="0" cy="${36 + 5 * voice}" rx="${4 + 3 * voice}" ry="${3 * voice}" fill="#ff9772"/>`
    : `<path d="${aha ? "M-10 29Q0 50 10 29Z" : "M-7 29Q0 37 7 29"}" stroke="#18362d" fill="${aha ? "#18362d" : "none"}" stroke-width="4"/>`
}
${aha ? '<path d="M-29 -89L-39 -104M0 -86V-110M29 -89L39 -104" fill="none" stroke="#ffac20" stroke-width="9"/>' : ""}
</g></g>`;
}
