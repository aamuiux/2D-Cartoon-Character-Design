// Shared furniture + scene definitions for Golpo Flicks boards and the character sheet.
// Figures live in a 240x480 box; scenes are 640x440.
const INK = 'stroke="#141010" stroke-width="3.2" stroke-linejoin="round"';
const WOOD = '#8A5A3C', WOOD_D = '#6B4129', WOOD_L = '#A06A46';

function chair(kid) {
  if (kid) return `<rect x="70" y="336" width="100" height="112" rx="8" fill="${WOOD}" ${INK}></rect>`
    + `<rect x="62" y="438" width="116" height="14" rx="5" fill="${WOOD_L}" ${INK}></rect>`
    + `<rect x="70" y="450" width="10" height="16" fill="${WOOD_D}" ${INK}></rect><rect x="160" y="450" width="10" height="16" fill="${WOOD_D}" ${INK}></rect>`;
  return `<rect x="56" y="250" width="128" height="150" rx="10" fill="${WOOD}" ${INK}></rect>`
    + `<rect x="72" y="266" width="96" height="36" rx="6" fill="${WOOD_D}" stroke="none"></rect>`
    + `<rect x="44" y="390" width="152" height="18" rx="6" fill="${WOOD_L}" ${INK}></rect>`
    + `<rect x="54" y="406" width="12" height="60" fill="${WOOD_D}" ${INK}></rect><rect x="174" y="406" width="12" height="60" fill="${WOOD_D}" ${INK}></rect>`;
}
function mat() {
  return `<path d="M6 456 L234 456 L240 476 L0 476 Z" fill="#D9B77A" stroke="#141010" stroke-width="2.6" stroke-linejoin="round"></path>`
    + `<path d="M40 456 L36 476 M80 456 L78 476 M120 456 L120 476 M160 456 L162 476 M200 456 L204 476" stroke="#B08A4A" stroke-width="2"></path>`;
}

// ---- scenes (640x440). Figure box = 150x300, bottom on floor line y=410 unless noted.
function room(wall1, wall2, floor1, floor2) {
  return `<defs><linearGradient id="sw-${wall1.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${wall1}"></stop><stop offset="1" stop-color="${wall2}"></stop></linearGradient>`
    + `<linearGradient id="sf-${floor1.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${floor1}"></stop><stop offset="1" stop-color="${floor2}"></stop></linearGradient>`
    + `<radialGradient id="sv" cx="0.5" cy="0.4" r="0.8"><stop offset="0.6" stop-color="#2A0F14" stop-opacity="0"></stop><stop offset="1" stop-color="#2A0F14" stop-opacity="0.3"></stop></radialGradient></defs>`
    + `<rect width="640" height="440" fill="url(#sw-${wall1.slice(1)})"></rect>`
    + `<rect y="330" width="640" height="110" fill="url(#sf-${floor1.slice(1)})"></rect><path d="M0 330 H640" stroke="#7A5236" stroke-width="6"></path>`;
}
const VIG = `<rect width="640" height="440" fill="url(#sv)" pointer-events="none"></rect>`;

const SCENES = [
  {
    id: 'dining', title: 'খাবার টেবিলে', note: 'চেয়ারে বসা ভঙ্গি। টেবিল সামনে থাকায় বুক পর্যন্ত দেখা যায়, যেমনটা রেফারেন্স ভিডিওতে ছিল।',
    back: room('#E9D2B4', '#D9BC98', '#B98A62', '#8F6444')
      + `<rect x="430" y="60" width="150" height="120" rx="6" fill="#F7EEDC" stroke="#7A5236" stroke-width="8"></rect><path d="M505 60 V180 M430 120 H580" stroke="#7A5236" stroke-width="5"></path>`
      + [40, 180, 320, 460].map(x => `<rect x="${x + 25}" y="196" width="100" height="160" rx="8" fill="${WOOD}" ${INK}></rect>`).join(''),
    figs: [['fatherInLaw', 'smile', 'sit', 40, 110], ['motherInLaw', 'neutral', 'sit', 180, 110], ['husband', 'laugh', 'sit', 320, 110], ['wife', 'smile', 'sit', 460, 110]],
    front: `<rect x="8" y="318" width="624" height="22" rx="6" fill="#F3E6C9" ${INK}></rect>`
      + `<path d="M18 338 H622 L614 440 H26 Z" fill="#EAD9B5" ${INK}></path><path d="M18 352 H622" stroke="#C9A76A" stroke-width="3"></path>`
      + [95, 235, 375, 515].map(x => `<ellipse cx="${x}" cy="326" rx="36" ry="7" fill="#FFFFFF" ${INK}></ellipse><ellipse cx="${x}" cy="324" rx="18" ry="3.5" fill="#E8B86A" stroke="none"></ellipse>`).join('')
      + `<ellipse cx="165" cy="322" rx="20" ry="8" fill="#C1563A" ${INK}></ellipse><ellipse cx="445" cy="322" rx="20" ry="8" fill="#5E8E63" ${INK}></ellipse>` + VIG
  },
  {
    id: 'floor', title: 'মেঝেতে মাদুরে বসে খাওয়া', note: 'মেঝেতে আসন করে বসা ভঙ্গি। খালি পা, সামনে থালা।',
    back: room('#EADBC2', '#DCC6A4', '#C79A70', '#9C6E4C')
      + `<path d="M20 360 L620 360 L640 430 L0 430 Z" fill="#D9B77A" stroke="#141010" stroke-width="3" stroke-linejoin="round"></path>`
      + `<path d="M80 360 L60 430 M160 360 L150 430 M240 360 L235 430 M320 360 L320 430 M400 360 L405 430 M480 360 L490 430 M560 360 L580 430" stroke="#B08A4A" stroke-width="2.5"></path>`,
    figs: [['husband', 'smile', 'floor', 30, 100], ['boy', 'laugh', 'floor', 175, 100], ['girl', 'smile', 'floor', 320, 100], ['wife', 'smile', 'floor', 465, 100]],
    front: [105, 250, 395, 540].map(x => `<ellipse cx="${x}" cy="414" rx="34" ry="9" fill="#C9CFD4" ${INK}></ellipse><ellipse cx="${x}" cy="411" rx="18" ry="4" fill="#F3E6C9" stroke="none"></ellipse>`).join('')
      + `<ellipse cx="320" cy="424" rx="26" ry="9" fill="#C1563A" ${INK}></ellipse>` + VIG
  },
  {
    id: 'sofa', title: 'সোফায় বসা', note: 'চেয়ারের ভঙ্গিই সোফায় কাজ করে, শুধু পেছনে সোফা।',
    back: room('#E3D3BA', '#D3BD9C', '#B98A62', '#8F6444')
      + `<rect x="250" y="70" width="140" height="90" rx="4" fill="#BFD9D2" stroke="#7A5236" stroke-width="8"></rect>`
      + `<rect x="60" y="210" width="520" height="160" rx="40" fill="#7E9A7E" ${INK}></rect>`
      + `<rect x="70" y="342" width="500" height="34" rx="12" fill="#8FAA8F" ${INK}></rect>`
      + `<rect x="80" y="374" width="480" height="20" fill="#6F8D70" ${INK}></rect><rect x="96" y="392" width="14" height="18" fill="${WOOD_D}" ${INK}></rect><rect x="530" y="392" width="14" height="18" fill="${WOOD_D}" ${INK}></rect>`,
    figs: [['wifeFather', 'smile', 'sit', 105, 110], ['wifeMother', 'laugh', 'sit', 245, 110], ['wife', 'smile', 'sit', 385, 110]],
    front: `<rect x="36" y="270" width="72" height="124" rx="30" fill="#6F8D70" ${INK}></rect><rect x="532" y="270" width="72" height="124" rx="30" fill="#6F8D70" ${INK}></rect>` + VIG
  },
  {
    id: 'bed', title: 'খাটে বসা', note: 'চেয়ারের ভঙ্গিতে খাটের কিনারায় বসা। শিশু বসে আছে খাটের উপর।',
    back: room('#3E4A6B', '#2F3A57', '#6B5446', '#4E3C32')
      + `<circle cx="560" cy="70" r="22" fill="#F6EFD8" opacity="0.9"></circle>`
      + `<path d="M60 340 V170 Q60 150 80 150 H560 Q580 150 580 170 V340 Z" fill="${WOOD}" ${INK}></path><rect x="90" y="172" width="460" height="110" rx="14" fill="${WOOD_D}" stroke="none"></rect>`
      + `<rect x="90" y="250" width="110" height="46" rx="18" fill="#E9E1F2" ${INK}></rect><rect x="440" y="250" width="110" height="46" rx="18" fill="#E9E1F2" ${INK}></rect>`
      + `<rect x="48" y="300" width="544" height="56" rx="14" fill="#2A9A8E" ${INK}></rect><path d="M60 318 H580" stroke="#E0A430" stroke-width="3"></path>`,
    figs: [['husband', 'smile', 'sit', 120, 110], ['baby', 'laugh', 'stand', 245, 40], ['wife', 'smile', 'sit', 370, 110]],
    front: `<rect x="40" y="352" width="560" height="30" rx="6" fill="${WOOD}" ${INK}></rect><rect x="54" y="380" width="18" height="30" fill="${WOOD_D}" ${INK}></rect><rect x="568" y="380" width="18" height="30" fill="${WOOD_D}" ${INK}></rect>`
      + `<rect width="640" height="440" fill="#1A2440" opacity="0.18" pointer-events="none"></rect>` + VIG
  }
];

module.exports = { chair, mat, SCENES };
